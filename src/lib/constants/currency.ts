// Wollnut balances are INR-denominated end to end.
// 1 credit unit = ₹1 of ex-GST GPU usage. Top-ups are charged +18% GST.
export const BILLING_CURRENCY = "INR" as const;
export const GST_RATE = 0.18;
export const LOW_CREDITS_THRESHOLD_INR = 100; // ₹100
export function gstBreakup(creditAmountInr: number) {
  const taxableAmount = Math.round(creditAmountInr * 100) / 100;
  const gstAmount = Math.round(taxableAmount * GST_RATE * 100) / 100;
  const totalAmount = Math.round((taxableAmount + gstAmount) * 100) / 100;
  return { taxableAmount, gstAmount, totalAmount, totalPaise: Math.round(totalAmount * 100) };
}
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
