"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { HERO_IMAGE } from "@/lib/products";

const JewelryScene = dynamic(() => import("./three/JewelryScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#100e0b]">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Koleksi perhiasan Calder Jewels"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100e0b] via-[#100e0b]/60 to-[#100e0b]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100e0b]/85 via-[#100e0b]/25 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-28 pb-16 lg:grid-cols-2 lg:pt-32 lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-xs uppercase tracking-[0.3em] text-[#d4b483]"
          >
            Dikerjakan tangan di Surabaya sejak 2019
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Perhiasan yang dipakai, bukan dipajang
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-md text-base leading-relaxed text-white/70"
          >
            Dikerjakan dua pengrajin tetap, dari gambar desain sampai poles
            akhir. Tiap pesanan kami foto sebelum dikirim, jadi kamu tahu
            persis apa yang datang.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/products"
              className="bg-white px-8 py-3.5 text-sm font-medium text-[#100e0b] transition-opacity hover:opacity-85"
            >
              Jelajahi Koleksi
            </Link>
            <Link
              href="#kategori"
              className="border border-white/40 px-8 py-3.5 text-sm text-white transition-colors hover:border-white"
            >
              Lihat Kategori
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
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
