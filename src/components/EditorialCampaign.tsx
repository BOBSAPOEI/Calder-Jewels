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
    <section ref={ref} className="relative h-[90vh] min-h-[560px] overflow-hidden">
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
            Kampanye Musim Ini · Heritage
          </p>
          <h2 className="mt-4 font-display text-5xl font-light leading-[1.05] sm:text-6xl">
            Satu batu,
            <br />
            <em className="italic">seribu cahaya</em>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
            Dipoles tiga tahap sampai kilaunya terlihat dari seberang meja makan malam.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link href="/collections/heritage" className="btn-light">
              Temukan Kampanye
            </Link>
            <Link
              href="/products?category=Kalung"
              className="link-underline text-[11px] font-semibold uppercase tracking-[0.22em]"
            >
              Belanja kalung
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
