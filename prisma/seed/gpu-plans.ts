// prisma/seed/gpu-plans.ts
// INR ex-GST Saver/Pro ladder — must match src/lib/constants/pricing.ts.
// 1 credit unit = ₹1. Saver = spot/interruptible; Pro = guaranteed.
// e2ePlanId values are placeholders until a supply deal + provider plan sync.

import type { Prisma } from "@prisma/client";

export const GPU_PLANS_SEED: Prisma.GPUPlanCreateInput[] = [
  {
    e2ePlanId: "gpu-l4-saver", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA L4 — Saver",
    gpuShortName: "L4",
    vram: "24GB",
    vcpus: 8,
    ram: "64GB",
    storage: "200GB NVMe",
    infiniband: null,
    tier: "SAVER",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 59, // INR ex-GST
    wollnutPricePerMinute: 0.983333,
    available: true,
    availableCount: "1x",
    sortOrder: 1,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-l4-pro", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA L4 — Pro",
    gpuShortName: "L4",
    vram: "24GB",
    vcpus: 8,
    ram: "64GB",
    storage: "200GB NVMe",
    infiniband: null,
    tier: "PRO",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 79, // INR ex-GST
    wollnutPricePerMinute: 1.316667,
    available: true,
    availableCount: "1x",
    sortOrder: 2,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-a100-saver", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA A100 — Saver",
    gpuShortName: "A100",
    vram: "80GB",
    vcpus: 16,
    ram: "112GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "SAVER",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 149, // INR ex-GST
    wollnutPricePerMinute: 2.483333,
    available: true,
    availableCount: "1x",
    sortOrder: 3,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-a100-pro", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA A100 — Pro",
    gpuShortName: "A100",
    vram: "80GB",
    vcpus: 16,
    ram: "112GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "PRO",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 189, // INR ex-GST
    wollnutPricePerMinute: 3.150000,
    available: true,
    availableCount: "1x",
    sortOrder: 4,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-h100-saver", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA H100 — Saver",
    gpuShortName: "H100",
    vram: "80GB",
    vcpus: 16,
    ram: "200GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "SAVER",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 225, // INR ex-GST
    wollnutPricePerMinute: 3.750000,
    available: true,
    availableCount: "1x",
    sortOrder: 5,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-h100-pro", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA H100 — Pro",
    gpuShortName: "H100",
    vram: "80GB",
    vcpus: 16,
    ram: "200GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "PRO",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 299, // INR ex-GST
    wollnutPricePerMinute: 4.983333,
    available: true,
    availableCount: "1x",
    sortOrder: 6,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-h200-saver", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA H200 — Saver",
    gpuShortName: "H200",
    vram: "141GB",
    vcpus: 16,
    ram: "200GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "SAVER",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 349, // INR ex-GST
    wollnutPricePerMinute: 5.816667,
    available: true,
    availableCount: "1x",
    sortOrder: 7,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-h200-pro", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA H200 — Pro",
    gpuShortName: "H200",
    vram: "141GB",
    vcpus: 16,
    ram: "200GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "PRO",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 429, // INR ex-GST
    wollnutPricePerMinute: 7.150000,
    available: true,
    availableCount: "1x",
    sortOrder: 8,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-b200-saver", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA B200 — Saver",
    gpuShortName: "B200",
    vram: "192GB",
    vcpus: 26,
    ram: "250GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "SAVER",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 499, // INR ex-GST
    wollnutPricePerMinute: 8.316667,
    available: false,
    availableCount: "1x",
    sortOrder: 9,
    category: "gpu",
  },
  {
    e2ePlanId: "gpu-b200-pro", // placeholder until provider plan sync (supply deal)
    gpuName: "NVIDIA B200 — Pro",
    gpuShortName: "B200",
    vram: "192GB",
    vcpus: 26,
    ram: "250GB",
    storage: "500GB NVMe",
    infiniband: null,
    tier: "PRO",
    currency: "INR",
    e2ePricePerHour: 0, // provider cost unknown until supply is signed
    wollnutPricePerHour: 649, // INR ex-GST
    wollnutPricePerMinute: 10.816667,
    available: true,
    availableCount: "1x",
    sortOrder: 10,
    category: "gpu",
  },
];
