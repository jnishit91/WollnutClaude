"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

const SERVICES = [
  { name: "Website", state: "Live" },
  { name: "Web Dashboard", state: "Pilot" },
  { name: "Authentication", state: "Pilot" },
  { name: "REST API", state: "In development" },
  { name: "Instance Provisioning", state: "Not yet live" },
  { name: "Billing & Payments", state: "Not yet live" },
  { name: "GPU Infrastructure", state: "Supply being arranged" },
  { name: "Background Jobs", state: "Not yet live" },
  { name: "Model Endpoints", state: "Coming soon" },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-surface-950">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-surface-800/50">
        <div className="bg-grid absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              System Status
            </h1>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/5 px-4 py-2">
              <Rocket className="h-5 w-5 text-brand-400" />
              <span className="text-sm font-medium text-brand-400">
                Pre-Launch — Pilot Access
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {/* Services list */}
        <div className="rounded-xl border border-surface-800 bg-surface-900">
          {SERVICES.map((service, i) => (
            <div
              key={service.name}
              className={`flex items-center justify-between px-5 py-4 ${
                i < SERVICES.length - 1 ? "border-b border-surface-800" : ""
              }`}
            >
              <span className="text-sm font-medium text-white">
                {service.name}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-surface-500">
                  {service.state}
                </span>
                <div className="h-2 w-2 rounded-full bg-surface-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Info note */}
        <div className="mt-10 rounded-xl border border-brand-500/20 bg-brand-500/5 p-6 text-center">
          <p className="text-sm text-surface-300">
            Wollnut Labs is pre-launch: the website is live and GPU supply is
            being arranged. Nothing above marked “not yet live” is sold today.
            Support promise at launch: email/WhatsApp reply within 2 working hours, Monday–Saturday.
          </p>
        </div>

      </div>
    </div>
  );
}
