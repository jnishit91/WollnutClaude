export const GPU_PRICING = [
  { gpu: "L4", name: "NVIDIA L4", vram: "24GB", saverPerHour: 59, proPerHour: 79, waitlist: false },
  { gpu: "A100", name: "NVIDIA A100", vram: "80GB", saverPerHour: 149, proPerHour: 189, waitlist: false },
  { gpu: "H100", name: "NVIDIA H100", vram: "80GB", saverPerHour: 225, proPerHour: 299, waitlist: false },
  { gpu: "H200", name: "NVIDIA H200", vram: "141GB", saverPerHour: 349, proPerHour: 429, waitlist: false },
  { gpu: "B200", name: "NVIDIA B200", vram: "192GB", saverPerHour: 499, proPerHour: 649, waitlist: true },
] as const;
// Saver = spot/interruptible capacity, labelled as such before purchase. Pro = guaranteed.
// All prices are ₹ per GPU-hour, exclusive of GST (+18%); billed per minute.
export const RESERVED_FACTOR = 0.75; // ~25% off Pro
export const PRICES_CHECKED = "December 2026";
export const COMPETITOR_H100_PER_HOUR = { e2e: 379, jarvislabs: 330 } as const;
