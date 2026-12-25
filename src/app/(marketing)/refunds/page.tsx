"use client";
import { motion } from "framer-motion";
const sections = [
  { title: "Unused prepaid credits", content: "Unused prepaid credits are refundable pro-rata within 30 days of your first purchase. Credits already consumed by running instances are not refundable." },
  { title: "Saver (spot) instances", content: "Saver instances run on spot capacity and are interruptible; this is labelled before purchase. Interruption itself is not refundable beyond your unused prepaid balance." },
  { title: "Downtime", content: "If downtime is caused by Wollnut Labs or its infrastructure partners, we will issue service credits for the affected period." },
  { title: "How refunds are paid", content: "Approved refunds go to the original payment method within 7–10 business days of approval." },
  { title: "Contact", content: "To request a refund, contact support. TODO (Nishit): confirm the working support email and WhatsApp number before launch." },
];
export default function RefundsPage() {
  return (
    <div className="min-h-screen bg-surface-950">
      <div className="relative overflow-hidden border-b border-surface-800/50">
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold tracking-tight text-white">Refund Policy</h1>
            <p className="mt-4 text-surface-400">Last updated: 25 December 2026</p>
          </motion.div>
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-semibold text-white">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-surface-300">{s.content}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
