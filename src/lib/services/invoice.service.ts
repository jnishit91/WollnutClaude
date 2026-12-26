// GST tax-invoice structure. Seller identity comes ONLY from env config
// (WOLLNUT_LEGAL_NAME / WOLLNUT_GSTIN / WOLLNUT_ADDRESS / WOLLNUT_STATE_CODE);
// nothing is hard-coded or published until Master Jain supplies GST details.
import prisma from "@/lib/prisma";
import { GST_RATE } from "@/lib/constants/currency";

export function sellerConfig() {
  return {
    legalName: process.env.WOLLNUT_LEGAL_NAME ?? "",
    gstin: process.env.WOLLNUT_GSTIN ?? "",
    address: process.env.WOLLNUT_ADDRESS ?? "",
    stateCode: process.env.WOLLNUT_STATE_CODE ?? "", // first 2 digits of GSTIN
    sacCode: process.env.WOLLNUT_SAC_CODE ?? "998315", // confirm with CA
  };
}
export function sellerConfigured() {
  const s = sellerConfig();
  return Boolean(s.legalName && s.gstin && s.address && s.stateCode);
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Tax breakup: intra-state = CGST+SGST 9%+9%, inter-state = IGST 18%. */
export function taxBreakup(taxableAmount: number, sellerState: string, placeOfSupply: string | null) {
  const gst = r2(taxableAmount * GST_RATE);
  const intra = Boolean(placeOfSupply && sellerState && placeOfSupply.slice(0, 2) === sellerState.slice(0, 2));
  return intra
    ? { cgstAmount: r2(gst / 2), sgstAmount: r2(gst - r2(gst / 2)), igstAmount: 0, gstAmount: gst }
    : { cgstAmount: 0, sgstAmount: 0, igstAmount: gst, gstAmount: gst };
}

/**
 * Issue (idempotently) the monthly tax invoice for credit purchases.
 * Taxable amount = ex-GST credits purchased that month; GST was charged
 * on top at checkout, so total = taxable + GST. Refuses to issue until
 * seller GST config exists — no fake invoices.
 */
export async function issueMonthlyInvoice(userId: string, month: string) {
  if (!/^\d{4}-\d{2}$/.test(month)) throw new Error("month must be YYYY-MM");
  const seller = sellerConfig();
  if (!sellerConfigured()) {
    throw new Error("Seller GST details not configured (WOLLNUT_LEGAL_NAME/GSTIN/ADDRESS/STATE_CODE)");
  }
  const existing = await prisma.invoice.findUnique({ where: { userId_month: { userId, month } } });
  if (existing?.invoiceNumber) return existing;

  const [y, m] = month.split("-").map(Number);
  const start = new Date(y!, m! - 1, 1);
  const end = new Date(y!, m!, 1);
  const purchases = await prisma.transaction.findMany({
    where: { userId, type: "CREDIT_PURCHASE", createdAt: { gte: start, lt: end } },
    orderBy: { createdAt: "asc" },
  });
  const taxableAmount = r2(purchases.reduce((s, t) => s + Number(t.taxableAmount ?? t.amount), 0));
  const user = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { gstin: true, placeOfSupply: true, name: true, email: true },
  });
  const tax = taxBreakup(taxableAmount, seller.stateCode, user.placeOfSupply);
  const fy = m! >= 4 ? `${y}-${String((y! + 1) % 100).padStart(2, "0")}` : `${y! - 1}-${String(y! % 100).padStart(2, "0")}`;
  const count = await prisma.invoice.count({ where: { invoiceNumber: { startsWith: `WN/${fy}/` } } });
  const invoiceNumber = `WN/${fy}/${String(count + 1).padStart(4, "0")}`;

  const data = {
    invoiceNumber,
    taxableAmount,
    cgstAmount: tax.cgstAmount,
    sgstAmount: tax.sgstAmount,
    igstAmount: tax.igstAmount,
    totalAmount: r2(taxableAmount + tax.gstAmount),
    currency: "INR",
    sacCode: seller.sacCode,
    placeOfSupply: user.placeOfSupply,
    buyerGstin: user.gstin,
    sellerGstin: seller.gstin,
    breakdown: {
      purchases: purchases.map((t) => ({
        id: t.id, date: t.createdAt.toISOString(),
        taxableAmount: Number(t.taxableAmount ?? t.amount),
        gstAmount: Number(t.gstAmount ?? 0),
        razorpayPaymentId: t.razorpayPaymentId,
      })),
    },
  };
  return existing
    ? prisma.invoice.update({ where: { id: existing.id }, data })
    : prisma.invoice.create({ data: { userId, month, ...data } });
}

/** Minimal dependency-free PDF (single page, text) for a tax invoice. */
export function invoicePdf(inv: {
  invoiceNumber: string | null; month: string; taxableAmount: unknown;
  cgstAmount: unknown; sgstAmount: unknown; igstAmount: unknown;
  totalAmount: unknown; sacCode: string; buyerGstin: string | null;
  sellerGstin: string | null; placeOfSupply: string | null; createdAt: Date;
}, buyer: { name: string | null; email: string }): Buffer {
  const seller = sellerConfig();
  const lines = [
    "TAX INVOICE",
    seller.legalName, seller.address, `GSTIN: ${seller.gstin}`,
    "",
    `Invoice No: ${inv.invoiceNumber ?? "-"}   Date: ${inv.createdAt.toISOString().slice(0, 10)}   Period: ${inv.month}`,
    `Buyer: ${buyer.name ?? ""} <${buyer.email}>`,
    `Buyer GSTIN: ${inv.buyerGstin ?? "Unregistered"}   Place of supply: ${inv.placeOfSupply ?? "-"}`,
    "",
    `Description: GPU cloud credits (SAC ${inv.sacCode})`,
    `Taxable amount: Rs. ${Number(inv.taxableAmount).toFixed(2)}`,
    ...(Number(inv.cgstAmount) ? [`CGST 9%: Rs. ${Number(inv.cgstAmount).toFixed(2)}`, `SGST 9%: Rs. ${Number(inv.sgstAmount).toFixed(2)}`] : []),
    ...(Number(inv.igstAmount) ? [`IGST 18%: Rs. ${Number(inv.igstAmount).toFixed(2)}`] : []),
    `Total: Rs. ${Number(inv.totalAmount).toFixed(2)}`,
    "",
    "Credits are INR-denominated (1 unit = Rs. 1 ex-GST usage), billed per minute.",
  ];
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const content = "BT /F1 11 Tf 50 790 Td 15 TL " + lines.map((l) => `(${esc(l)}) Tj T*`).join(" ") + " ET";
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n"; const offsets: number[] = [];
  objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` +
    offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("") +
    `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "latin1");
}
