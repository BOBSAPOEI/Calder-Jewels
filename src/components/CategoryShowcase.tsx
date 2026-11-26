"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/products";
import { luxuryEase } from "@/lib/motion";

export default function CategoryShowcase() {
  return (
    <section id="kategori" className="bg-surface py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: luxuryEase }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            Telusuri
          </p>
          <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Belanja per Kategori
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: luxuryEase, delay: i * 0.12 }}
            >
              <Link href={`/products?category=${cat.name}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-background">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-full" />
                </div>
                <div className="mt-4 flex items-center justify-center gap-1.5 text-center">
                  <h3 className="text-xs uppercase tracking-[0.3em] text-foreground">
                    {cat.name}
                  </h3>
                  <span className="translate-x-0 text-gold-soft opacity-0 transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:opacity-100">
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
