"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";
import MagneticButton from "./MagneticButton";
import FloatingParticles from "./FloatingParticles";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-background">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-[15%] top-[-15%] h-[60vw] w-[60vw] rounded-full bg-gold/15 blur-[120px]"
          animate={{ x: [0, 60, -20, 0], y: [0, 40, -30, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-20%] top-[5%] h-[50vw] w-[50vw] rounded-full bg-blush/20 blur-[130px]"
          animate={{ x: [0, -50, 30, 0], y: [0, 30, -40, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute bottom-[-25%] left-[15%] h-[45vw] w-[45vw] rounded-full bg-surface blur-[100px]"
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/60" />
        <FloatingParticles />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-10 pb-16 lg:grid-cols-2 lg:pt-32 lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase, delay: 0.4 }}
            className="mb-4 text-xs uppercase tracking-[0.3em] text-gold-soft"
          >
            Dikerjakan tangan di Surabaya sejak 2019
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxuryEase, delay: 0.55 }}
            className="max-w-xl font-display text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl"
          >
            Perhiasan yang dipakai, bukan dipajang
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: luxuryEase, delay: 0.75 }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted"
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
                className="block bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-all duration-500 hover:opacity-85"
              >
                Jelajahi Koleksi
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="#kategori"
                className="block border border-foreground/25 px-8 py-3.5 text-sm text-foreground transition-all duration-500 hover:border-foreground/60"
              >
                Lihat Kategori
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.3, ease: luxuryEase }}
          className="relative order-first mx-auto w-full max-w-md lg:order-none lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            <motion.div
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3.2, ease: luxuryEase }}
              className="absolute inset-0"
            >
              <Image
                src="/images/products/ring-solitaire-vertical.jpeg"
                alt="Cincin solitaire Calder"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </motion.div>
          </div>
          <div className="mt-4 flex items-baseline justify-between text-[11px] uppercase tracking-[0.3em] text-muted">
            <span>Eternal Solitaire</span>
            <Link href="/products/eternal-solitaire-ring" className="text-foreground underline-offset-4 hover:underline">
              Lihat detail
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
