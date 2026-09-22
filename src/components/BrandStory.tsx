"use client";

import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";
import AnimatedCounter from "./AnimatedCounter";

const STATS = [
  { value: "2019", label: "Mulai dari bengkel kecil" },
  { value: "1.200+", label: "Pesanan sudah dikirim" },
  { value: "2", label: "Pengrajin tetap sampai sekarang" },
];

export default function BrandStory() {
  return (
    <section className="border-y hairline bg-surface py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: luxuryEase }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            Kenapa Calder
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-foreground sm:text-4xl">
            Bukan pabrik, masih bengkel
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-foreground/70">
            Calder Jewels mulai dari bengkel kecil di Surabaya tahun 2019.
            Sampai sekarang prosesnya masih sama: gambar desain, cor, poles,
            lalu dicek satu per satu sebelum dikirim. Kalau ada cacat, kami
            yang pertama tahu — bukan kamu.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/70">
            Nggak ada tim CS puluhan orang di sini. Yang balas chat kamu di
            WhatsApp biasanya orang yang juga ikut mengecek pesanan kamu.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: luxuryEase, delay: 0.15 }}
          className="flex flex-col justify-center gap-8 sm:flex-row sm:gap-6 lg:flex-col lg:gap-8"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="border-l-2 border-gold/40 pl-5">
              <AnimatedCounter
                value={stat.value}
                className="font-display text-4xl text-gold-soft"
              />
              <p className="mt-1 text-sm text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
