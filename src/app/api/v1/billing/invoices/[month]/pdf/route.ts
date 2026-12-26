// Download the issued GST tax invoice PDF for a month.
import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth-helpers";
import prisma from "@/lib/prisma";
import { apiError, withErrorHandler } from "@/lib/utils/api-response";
import { invoicePdf, sellerConfigured } from "@/lib/services/invoice.service";

export const GET = withErrorHandler(async (_req, ctx: { params: Promise<Record<string, string>> }) => {
  const user = await requireAuth();
  if (!sellerConfigured()) return apiError("GST invoicing is not configured yet", 409, "GST_NOT_CONFIGURED");
  const inv = await prisma.invoice.findUnique({
    where: { userId_month: { userId: user.id, month: (await ctx.params).month ?? "" } },
  });
  if (!inv?.invoiceNumber) return apiError("Invoice not issued for this month", 404, "INVOICE_NOT_FOUND");
  const pdf = invoicePdf(inv, { name: user.name ?? null, email: user.email ?? "" });
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${inv.invoiceNumber.replace(/\//g, "-")}.pdf"`,
    },
  });
});
