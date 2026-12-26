-- INR-denominated billing. Additive + idempotent; existing balances are NOT
-- altered in value (1 unit is now explicitly ₹1 ex-GST). If any balance was
-- ever bought in USD, review it manually before selling — code no longer
-- accepts USD top-ups.
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "currency" TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "gstin" TEXT;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "placeOfSupply" TEXT;
ALTER TABLE "Instance" ADD COLUMN IF NOT EXISTS "tier" TEXT NOT NULL DEFAULT 'PRO';
ALTER TABLE "Instance" ADD COLUMN IF NOT EXISTS "currency" TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE "GPUPlan" ADD COLUMN IF NOT EXISTS "tier" TEXT NOT NULL DEFAULT 'PRO';
ALTER TABLE "GPUPlan" ADD COLUMN IF NOT EXISTS "currency" TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE "Transaction" ADD COLUMN IF NOT EXISTS "currency" TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE "Transaction" ADD COLUMN IF NOT EXISTS "taxableAmount" DECIMAL(12,2);
ALTER TABLE "Transaction" ADD COLUMN IF NOT EXISTS "gstAmount" DECIMAL(12,2);
CREATE UNIQUE INDEX IF NOT EXISTS "Transaction_razorpayPaymentId_key" ON "Transaction"("razorpayPaymentId");
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "invoiceNumber" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "Invoice_invoiceNumber_key" ON "Invoice"("invoiceNumber");
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "taxableAmount" DECIMAL(12,2) NOT NULL DEFAULT 0;
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "cgstAmount" DECIMAL(12,2) NOT NULL DEFAULT 0;
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "sgstAmount" DECIMAL(12,2) NOT NULL DEFAULT 0;
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "igstAmount" DECIMAL(12,2) NOT NULL DEFAULT 0;
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "sacCode" TEXT NOT NULL DEFAULT '998315';
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "placeOfSupply" TEXT;
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "buyerGstin" TEXT;
ALTER TABLE "Invoice" ADD COLUMN IF NOT EXISTS "sellerGstin" TEXT;
ALTER TABLE "Invoice" ALTER COLUMN "currency" SET DEFAULT 'INR';
UPDATE "Invoice" SET "currency" = 'INR' WHERE "currency" = 'USD';
-- Legacy dollar-priced plans must never sell again; seed creates INR Saver/Pro rows.
UPDATE "GPUPlan" SET "available" = false WHERE "e2ePlanId" NOT LIKE 'gpu-%-saver' AND "e2ePlanId" NOT LIKE 'gpu-%-pro';
