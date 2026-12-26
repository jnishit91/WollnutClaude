// src/app/api/v1/billing/invoices/route.ts
// List monthly invoices for the authenticated user

import { requireAuth } from "@/lib/auth-helpers";
import prisma from "@/lib/prisma";
import { apiSuccess, apiError, withErrorHandler } from "@/lib/utils/api-response";
import { issueMonthlyInvoice, sellerConfigured } from "@/lib/services/invoice.service";
import { z } from "zod";

export const GET = withErrorHandler(async () => {
  const user = await requireAuth();

  // Aggregate usage logs by month to generate invoice summaries
  const usageLogs = await prisma.usageLog.findMany({
    where: { userId: user.id },
    select: {
      startTime: true,
      amountCharged: true,
      durationMin: true,
    },
    orderBy: { startTime: "desc" },
  });

  // Group by month
  const monthMap = new Map<
    string,
    { totalAmount: number; totalHours: number; instanceCount: Set<string> }
  >();

  // Also get instance counts per month
  const allLogs = await prisma.usageLog.findMany({
    where: { userId: user.id },
    select: {
      startTime: true,
      amountCharged: true,
      durationMin: true,
      instanceId: true,
    },
    orderBy: { startTime: "desc" },
  });

  for (const log of allLogs) {
    const month = `${log.startTime.getFullYear()}-${String(log.startTime.getMonth() + 1).padStart(2, "0")}`;
    const existing = monthMap.get(month) ?? {
      totalAmount: 0,
      totalHours: 0,
      instanceCount: new Set<string>(),
    };
    existing.totalAmount += Number(log.amountCharged ?? 0);
    existing.totalHours += (log.durationMin ?? 0) / 60;
    existing.instanceCount.add(log.instanceId);
    monthMap.set(month, existing);
  }

  const issued = await prisma.invoice.findMany({ where: { userId: user.id } });
  const byMonth = new Map(issued.map((i) => [i.month, i]));
  const invoices = Array.from(monthMap.entries()).map(([month, data]) => {
    const inv = byMonth.get(month);
    return {
      month,
      currency: "INR",
      totalAmount: Math.round(data.totalAmount * 100) / 100, // ex-GST usage, INR
      totalHours: Math.round(data.totalHours * 100) / 100,
      instanceCount: data.instanceCount.size,
      invoiceNumber: inv?.invoiceNumber ?? null,
      taxableAmount: inv ? Number(inv.taxableAmount) : null,
      cgstAmount: inv ? Number(inv.cgstAmount) : null,
      sgstAmount: inv ? Number(inv.sgstAmount) : null,
      igstAmount: inv ? Number(inv.igstAmount) : null,
      invoiceTotal: inv ? Number(inv.totalAmount) : null,
      pdfUrl: inv?.invoiceNumber ? `/api/v1/billing/invoices/${month}/pdf` : null,
    };
  });

  return apiSuccess(invoices);
});

// Issue the GST tax invoice for a month (idempotent). Blocked until seller
// GST config (env) is supplied — we never issue a fake invoice.
export const POST = withErrorHandler(async (req) => {
  const user = await requireAuth();
  const { month } = z.object({ month: z.string().regex(/^\d{4}-\d{2}$/) }).parse(await req.json());
  if (!sellerConfigured()) {
    return apiError("GST invoicing is not configured yet", 409, "GST_NOT_CONFIGURED");
  }
  const inv = await issueMonthlyInvoice(user.id, month);
  return apiSuccess({
    month: inv.month, invoiceNumber: inv.invoiceNumber, currency: inv.currency,
    taxableAmount: Number(inv.taxableAmount), cgstAmount: Number(inv.cgstAmount),
    sgstAmount: Number(inv.sgstAmount), igstAmount: Number(inv.igstAmount),
    totalAmount: Number(inv.totalAmount),
    pdfUrl: `/api/v1/billing/invoices/${inv.month}/pdf`,
  });
});
