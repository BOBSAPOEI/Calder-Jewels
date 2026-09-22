"use client";

import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

const TESTIMONIALS = [
  {
    name: "Bagas P.",
    context: "Order cincin lamaran",
    quote:
      "Deg-degan nunggu approve desainnya wkwk. Pas barangnya dateng size pas, nggak perlu resize. Makasih Calder!",
  },
  {
    name: "Dinda A.",
    context: "Kalung Golden Cascade",
    quote:
      "Kalungnya bagus, sesuai foto. Pengirimannya agak lama sih, 5 hari, tapi worth it kok.",
  },
  {
    name: "Farhan R.",
    context: "Pelanggan sejak 2022",
    quote: "Udah order 3 kali di sini. Konsisten kualitasnya, jadi malas cari tempat lain.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: luxuryEase }}
        className="mb-14 flex flex-col items-center text-center"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
          Dari Chat WhatsApp
        </p>
        <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
          Kata yang Sudah Order
        </h2>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: luxuryEase, delay: i * 0.15 }}
            whileHover={{ y: -6 }}
            className="glass-panel relative overflow-hidden p-6 transition-shadow duration-500 hover:shadow-[0_20px_40px_-16px_rgba(22,20,15,0.15)]"
          >
            <span className="pointer-events-none absolute -right-2 -top-4 font-display text-8xl text-gold/10">
              &rdquo;
            </span>
            <blockquote className="relative text-sm leading-relaxed text-foreground/80">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="relative mt-5 text-sm">
              <span className="font-medium text-foreground">{t.name}</span>
              <span className="text-muted"> · {t.context}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
