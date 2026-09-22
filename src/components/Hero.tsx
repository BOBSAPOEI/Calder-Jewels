"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { HERO_IMAGE } from "@/lib/products";
import { luxuryEase } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

const JewelryScene = dynamic(() => import("./three/JewelryScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#100e0b]">
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3.2, ease: luxuryEase }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGE}
            alt="Koleksi perhiasan Calder Jewels"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#100e0b] via-[#100e0b]/60 to-[#100e0b]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100e0b]/85 via-[#100e0b]/25 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-28 pb-16 lg:grid-cols-2 lg:pt-32 lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase, delay: 0.4 }}
            className="mb-4 text-xs uppercase tracking-[0.3em] text-[#d4b483]"
          >
            Dikerjakan tangan di Surabaya sejak 2019
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxuryEase, delay: 0.55 }}
            className="max-w-xl font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Perhiasan yang dipakai, bukan dipajang
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: luxuryEase, delay: 0.75 }}
            className="mt-6 max-w-md text-base leading-relaxed text-white/70"
          >
            Dikerjakan dua pengrajin tetap, dari gambar desain sampai poles
            akhir. Tiap pesanan kami foto sebelum dikirim, jadi kamu tahu
            persis apa yang datang.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: luxuryEase, delay: 0.95 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <Link
                href="/products"
                className="block bg-white px-8 py-3.5 text-sm font-medium text-[#100e0b] transition-all duration-500 hover:opacity-85"
              >
                Jelajahi Koleksi
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="#kategori"
                className="block border border-white/40 px-8 py-3.5 text-sm text-white transition-all duration-500 hover:border-white"
              >
                Lihat Kategori
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.5, ease: luxuryEase }}
          className="relative order-first h-[320px] sm:h-[420px] lg:order-none lg:h-[560px]"
        >
          <JewelryScene variant="ring" className="h-full w-full" />
          <p className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-[11px] uppercase tracking-[0.25em] text-white/35">
            Seret untuk memutar
          </p>
        </motion.div>
      </div>
    </section>
  );
}
