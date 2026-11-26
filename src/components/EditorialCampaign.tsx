"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

export default function EditorialCampaign() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative h-[85vh] min-h-[520px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-[-10%_0]">
        <Image
          src="/images/products/necklace-halo-velvet.jpeg"
          alt="Kalung halo di atas bantalan beludru"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />

      <div className="relative mx-auto flex h-full max-w-7xl items-end px-6 pb-16 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.2, ease: luxuryEase }}
          className="max-w-md text-white"
        >
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/80">
            Koleksi Halo
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.1] sm:text-5xl">
            Satu batu, dipoles sampai kelihatan dari seberang meja
          </h2>
          <Link
            href="/products?category=Kalung"
            className="group mt-8 inline-flex items-center gap-3 text-sm tracking-wide"
          >
            <span className="border-b border-white/60 pb-1 transition-colors group-hover:border-white">
              Lihat kalungnya
            </span>
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
