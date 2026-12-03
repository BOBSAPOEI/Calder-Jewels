"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";
import { Stars } from "./ProductCard";

export const TESTIMONIALS = [
  {
    name: "Bagas P.",
    context: "Eternal Solitaire Ring",
    quote:
      "Deg-degan menunggu desainnya disetujui. Waktu barangnya datang, ukurannya pas tanpa perlu resize. Dia bilang ya — terima kasih Calder.",
  },
  {
    name: "Dinda A.",
    context: "Golden Cascade Necklace",
    quote:
      "Kalungnya persis seperti di foto, bahkan lebih cantik di bawah cahaya matahari. Kotaknya juga sangat rapi untuk dijadikan hadiah.",
  },
  {
    name: "Farhan R.",
    context: "Pelanggan sejak 2022",
    quote:
      "Sudah tiga kali order di sini. Kualitasnya konsisten dan yang membalas chat benar-benar paham perhiasan. Tidak perlu cari tempat lain.",
  },
  {
    name: "Nadia K.",
    context: "Classic Stud Earrings",
    quote:
      "Dipakai setiap hari sejak setahun lalu, masih berkilau. Grafir inisial di kotaknya jadi sentuhan kecil yang bikin terharu.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6500);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <p className="eyebrow">Cerita pelanggan</p>
        <div className="mt-6 flex items-center gap-3">
          <Stars rating={4.9} size={14} />
          <span className="text-xs text-muted">4.9 dari 1.200+ ulasan terverifikasi</span>
        </div>

        <div className="relative mt-10 min-h-[220px] w-full sm:min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.8, ease: luxuryEase }}
            >
              <blockquote className="font-display text-2xl font-light italic leading-snug text-foreground sm:text-[2rem]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 text-[11px] uppercase tracking-[0.25em]">
                <span className="text-foreground">{t.name}</span>
                <span className="text-muted"> · {t.context}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex gap-3">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setIndex(i)}
              aria-label={`Ulasan ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-foreground" : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
