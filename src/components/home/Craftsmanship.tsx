"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";
import AnimatedCounter from "../AnimatedCounter";
import { STEPS } from "@/lib/maison";


const STATS = [
  { value: "2019", label: "Berdiri di Surabaya" },
  { value: "1.200+", label: "Perhiasan dikirim" },
  { value: "4.9", label: "Rating rata-rata" },
];

export default function Craftsmanship() {
  return (
    <section className="overflow-hidden bg-foreground py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: luxuryEase }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/products/ring-blue-cushion-black.jpeg"
                alt="Cincin safir dikerjakan di bengkel Calder"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-2 hidden w-44 border-8 border-foreground sm:block lg:-right-10 lg:w-56">
              <div className="relative aspect-square">
                <Image src="/images/products/ring-sapphire-cushion-white.jpeg" alt="" fill sizes="220px" className="object-cover" />
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">Savoir-faire</p>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              Dikerjakan tangan,
              <br />
              <em className="italic text-white/80">dari sketsa sampai kilau</em>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
              Calder bukan pabrik. Dua pengrajin tetap kami mengerjakan setiap perhiasan dari awal sampai akhir —
              karena itu setiap karya memiliki karakter kecil yang membuatnya unik.
            </p>

            <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <motion.li
                  key={s.no}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: luxuryEase, delay: i * 0.1 }}
                  className="border-t border-white/15 pt-4"
                >
                  <span className="text-[10px] tracking-[0.25em] text-white/50">{s.no}</span>
                  <p className="mt-2 font-display text-xl">{s.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">{s.body}</p>
                </motion.li>
              ))}
            </ol>

            <div className="mt-12 flex flex-wrap items-end gap-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <AnimatedCounter value={s.value} className="font-display text-4xl font-light" />
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/50">{s.label}</p>
                </div>
              ))}
            </div>

            <Link href="/maison" className="btn-light mt-12 self-start">
              Kisah Maison
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
