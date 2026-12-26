// src/app/api/v1/billing/webhook/route.ts
// Razorpay webhook handler — NO auth required (Razorpay calls this directly)

import { NextResponse } from "next/server";
import { razorpayService } from "@/lib/services/razorpay.service";
import { billingService } from "@/lib/services/billing.service";
import prisma from "@/lib/prisma";
import { createLogger } from "@/lib/utils/logger";
import { gstBreakup } from "@/lib/constants/currency";

const log = createLogger("razorpay-webhook");

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing x-razorpay-signature header" },
        { status: 400 }
      );
    }

    // Verify webhook signature
    const isValid = razorpayService.verifyWebhookSignature(body, signature);
    if (!isValid) {
      log.warn("Invalid webhook signature");
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    const event = JSON.parse(body);
    const eventType = event.event as string;

    log.info("Received webhook event", {
      type: eventType,
      paymentId: event.payload?.payment?.entity?.id,
    });

    switch (eventType) {
      case "payment.captured": {
        const payment = event.payload.payment.entity;
        const notes = payment.notes as Record<string, string> | undefined;
        const userId = notes?.userId;
        const amount = parseFloat(notes?.creditAmount ?? notes?.amount ?? "0"); // ex-GST INR credit
        const { gstAmount, totalPaise } = gstBreakup(amount);
        const valid =
          payment.currency === "INR" && amount > 0 && Number(payment.amount) === totalPaise;

        if (userId && valid) {
          // Idempotent inside addCredits (and razorpayPaymentId is @unique):
          // whichever of verify-payment / webhook lands second is a no-op.
          const { duplicate } = await billingService.addCredits(
            userId,
            amount,
            payment.id,
            payment.order_id,
            "CREDIT_PURCHASE",
            { taxableAmount: amount, gstAmount }
          );

          if (!duplicate) {
            await prisma.notification.create({
              data: {
                userId,
                type: "credits_added",
                title: "Credits Added",
                message: `₹${amount.toFixed(2)} credits (ex-GST) have been added to your account.`,
                actionUrl: "/dashboard/billing",
              },
            });
            log.info("Credits added via webhook", { userId, amount });
          }
        } else if (userId) {
          log.warn("Webhook payment failed INR/GST validation", { userId, paymentId: payment.id });
        }
        break;
      }

      case "payment.failed": {
        const payment = event.payload.payment.entity;
        const notes = payment.notes as Record<string, string> | undefined;
        const userId = notes?.userId;

        log.warn("Payment failed", {
          paymentId: payment.id,
          userId,
          reason: payment.error_description,
        });
        break;
      }

      default:
        log.info("Unhandled webhook event", { type: eventType });
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    log.error(
      "Webhook processing failed",
      error instanceof Error ? error : new Error(String(error))
    );
    return NextResponse.json({ received: true }, { status: 200 });
  }
}
