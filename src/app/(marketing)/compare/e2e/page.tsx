"use client";

import { ComparisonPage } from "@/components/compare/ComparisonTable";

export default function CompareE2EPage() {
  return (
    <ComparisonPage
      competitorName="E2E Networks"
      competitorDescription="E2E Networks is one of India's largest GPU cloud providers. Here's how Wollnut Labs plans to differentiate with developer tools, simple billing, and a modern platform experience."
      tagline="We're building a better developer experience for GPU cloud — launching soon."
      features={[
        {
          category: "Pricing & Billing",
          features: [
            { name: "Per-minute billing", wollnut: true, competitor: false },
            { name: "H100 price (ex-GST)", wollnut: "₹225/hr Saver · ₹299 Pro", competitor: "₹379/hr" },
            { name: "Free credits on signup", wollnut: "₹500 free", competitor: false },
          ],
        },
        {
          category: "Developer Experience",
          features: [
            { name: "CLI tool", wollnut: true, competitor: false },
            { name: "Pre-built ML templates", wollnut: true, competitor: "Limited" },
            { name: "One-click model deployment", wollnut: true, competitor: false },
            { name: "OpenAI-compatible endpoints", wollnut: true, competitor: false },
            { name: "LLM Playground", wollnut: true, competitor: false },
            { name: "REST API", wollnut: true, competitor: true },
          ],
        },
        {
          category: "Storage",
          features: [
            { name: "Persistent volumes", wollnut: true, competitor: true },
            { name: "Free storage included", wollnut: "50GB free", competitor: false },
            { name: "NVMe SSD option", wollnut: true, competitor: true },
            { name: "Snapshots", wollnut: true, competitor: "Manual" },
          ],
        },
        {
          category: "Team & Organization",
          features: [
            { name: "Team management", wollnut: true, competitor: false },
            { name: "Role-based access control", wollnut: "5 roles", competitor: false },
            { name: "Per-team GPU budgets", wollnut: true, competitor: false },
            { name: "Audit logs", wollnut: true, competitor: false },
            { name: "SSO", wollnut: true, competitor: false },
          ],
        },
        {
          category: "Compliance & Location",
          features: [
            { name: "DPDP Act compliance", wollnut: true, competitor: true },
            { name: "Data center tier", wollnut: "Tier IV (Yotta G1)", competitor: "Tier III+" },
          ],
        },
      ]}
      pricingExample={{
        workload: "Fine-tuning Llama 3.1 70B — 8x H100 for 10 hours",
        wollnutCost: "₹23,920",
        competitorCost: "₹30,320",
        savings: "₹6,400 (21%), ex-GST — competitor list checked Dec 2026",
      }}
      advantages={[
        "CLI for scriptable GPU management",
        "One-click model serving endpoints",
        "Team management with RBAC",
        "Per-minute billing",
        "LLM Playground for testing models",
        "50GB free persistent storage",
      ]}
    />
  );
}
