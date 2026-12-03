"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

const BANNERS = [
  {
    eyebrow: "Koleksi Heritage",
    title: "Tekstur tangan,\ncerita dari bengkel",
    href: "/collections/heritage",
    cta: "Temukan Heritage",
    image: "/images/products/necklace-feather-rose.jpeg",
  },
  {
    eyebrow: "Koleksi Lumière",
    title: "Kilau kecil\nuntuk setiap hari",
    href: "/collections/lumiere",
    cta: "Temukan Lumière",
    image: "/images/products/earrings-twisted-hoop-drop.jpeg",
  },
];

export default function DuoBanners() {
  return (
    <section className="mx-auto grid max-w-7xl gap-4 px-6 py-20 md:grid-cols-2 lg:gap-6 lg:px-8 lg:py-28">
      {BANNERS.map((b, i) => (
        <motion.div
          key={b.href}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: luxuryEase, delay: i * 0.12 }}
        >
          <Link href={b.href} className="group relative block aspect-[4/5] overflow-hidden bg-surface">
            <Image
              src={b.image}
              alt={b.eyebrow}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-12">
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/75">{b.eyebrow}</p>
              <h3 className="mt-3 whitespace-pre-line font-display text-4xl font-light leading-[1.05] sm:text-5xl">
                {b.title}
              </h3>
              <span className="link-underline mt-6 inline-block text-[11px] font-semibold uppercase tracking-[0.22em]">
                {b.cta}
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
