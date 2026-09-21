"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/products";

export default function CategoryShowcase() {
  return (
    <section id="kategori" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            Telusuri
          </p>
          <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Belanja per Kategori
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link href={`/products?category=${cat.name}`} className="group block">
                <div className="relative aspect-square overflow-hidden bg-background">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 text-center">
                  <h3 className="text-base text-foreground">{cat.name}</h3>
                  <p className="mt-0.5 text-xs text-muted">{cat.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
