// src/app/api/v1/billing/verify-payment/route.ts
// Verify Razorpay payment after client-side checkout

import { requireAuth } from "@/lib/auth-helpers";
import { razorpayService } from "@/lib/services/razorpay.service";
import { billingService } from "@/lib/services/billing.service";
import prisma from "@/lib/prisma";
import { apiSuccess, apiError, withErrorHandler } from "@/lib/utils/api-response";
import { createLogger } from "@/lib/utils/logger";
import { z } from "zod";
import { gstBreakup } from "@/lib/constants/currency";

const log = createLogger("razorpay-verify");

const verifySchema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
});

export const POST = withErrorHandler(async (req) => {
  const user = await requireAuth();

  const body = await req.json();
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    verifySchema.parse(body);

  // Verify signature
  const isValid = razorpayService.verifyPayment(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  );

  if (!isValid) {
    log.warn("Payment signature verification failed", {
      userId: user.id,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
    return apiError("Payment verification failed", 400, "PAYMENT_VERIFICATION_FAILED");
  }

  // Fetch payment details from Razorpay and validate against our order notes.
  // Balances are INR-only: credit granted is the ex-GST amount; the amount
  // charged must equal credit + 18% GST, in INR, for this user and order.
  const payment = await razorpayService.getPaymentDetails(razorpay_payment_id);
  const notes = payment.notes as Record<string, string> | undefined;
  const creditAmount = parseFloat(notes?.creditAmount ?? notes?.amount ?? "0");
  const { gstAmount, totalPaise } = gstBreakup(creditAmount);
  const valid =
    payment.currency === "INR" &&
    payment.order_id === razorpay_order_id &&
    notes?.userId === user.id &&
    creditAmount > 0 &&
    Number(payment.amount) === totalPaise &&
    (payment.status === "captured" || payment.status === "authorized");
  if (!valid) {
    log.warn("Payment details do not match order", { userId: user.id, orderId: razorpay_order_id, paymentId: razorpay_payment_id });
    return apiError("Payment verification failed", 400, "PAYMENT_VERIFICATION_FAILED");
  }

  // Idempotent: safe if the webhook already credited this payment.
  const { balance: newBalance, duplicate } = await billingService.addCredits(
    user.id,
    creditAmount,
    razorpay_payment_id,
    razorpay_order_id,
    "CREDIT_PURCHASE",
    { taxableAmount: creditAmount, gstAmount }
  );

  if (!duplicate) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        type: "credits_added",
        title: "Credits Added",
        message: `₹${creditAmount.toFixed(2)} credits (ex-GST) have been added to your account.`,
        actionUrl: "/dashboard/billing",
      },
    });
  }

  log.info("Payment verified and credits added", {
    userId: user.id,
    amount: creditAmount,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
  });

  return apiSuccess({
    verified: true,
    amount: creditAmount,
    gstAmount,
    currency: "INR",
    duplicate,
    newBalance,
    paymentId: razorpay_payment_id,
  });
});
