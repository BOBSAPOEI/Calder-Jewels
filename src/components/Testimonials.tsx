"use client";

import { motion } from "framer-motion";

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
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mb-12 flex flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
          Dari Chat WhatsApp
        </p>
        <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
          Kata yang Sudah Order
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-panel rounded-2xl p-6"
          >
            <blockquote className="text-sm leading-relaxed text-foreground/80">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-medium text-foreground">{t.name}</span>
              <span className="text-muted"> · {t.context}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
