"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

const TILES = [
  {
    href: "/products?category=Cincin",
    image: "/images/products/ring-blue-cushion-black.jpeg",
    label: "Cincin",
    title: "Yang bikin orang nanya “beli di mana?”",
    aspect: "aspect-[3/4]",
    offset: "",
  },
  {
    href: "/products?category=Anting",
    image: "/images/products/earrings-pave-hoop-large.jpeg",
    label: "Anting",
    title: "Hoop pavé, dari yang kalem sampai yang ramai",
    aspect: "aspect-[4/5]",
    offset: "md:mt-32",
  },
];

export default function CuratedEdit() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-36">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: luxuryEase }}
        className="mb-14 max-w-xl"
      >
        <p className="text-[11px] uppercase tracking-[0.35em] text-gold-soft">
          Pilihan Bengkel
        </p>
        <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">
          Dua yang paling sering ditanyain bulan ini
        </h2>
      </motion.div>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        {TILES.map((tile, i) => (
          <motion.div
            key={tile.href}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: luxuryEase, delay: i * 0.15 }}
            className={tile.offset}
          >
            <Link href={tile.href} className="group block">
              <div className={`relative overflow-hidden bg-surface ${tile.aspect}`}>
                <Image
                  src={tile.image}
                  alt={tile.label}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted">
                {tile.label}
              </p>
              <h3 className="mt-2 font-display text-2xl text-foreground">
                {tile.title}
              </h3>
              <span className="mt-4 inline-block border-b border-foreground/30 pb-1 text-sm text-foreground transition-colors group-hover:border-foreground">
                Lihat koleksi
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
