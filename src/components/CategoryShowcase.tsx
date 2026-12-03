"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/products";
import { luxuryEase } from "@/lib/motion";
import SectionHeading from "./home/SectionHeading";

const EXTRA = [
  { name: "Baru", href: "/products?category=Baru", image: "/images/products/necklace-pear-pendant-silver.jpeg" },
  { name: "Set Hadiah", href: "/gifts", image: "/images/products/set-snowflake-necklace-earrings.jpeg" },
];

export default function CategoryShowcase() {
  const items = [
    EXTRA[0],
    ...CATEGORIES.map((c) => ({ name: c.name, href: `/products?category=${c.name}`, image: c.image })),
    EXTRA[1],
  ];

  return (
    <section id="kategori" className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Belanja berdasarkan kategori" title="Temukan yang kamu cari" />
        <div className="no-scrollbar -mx-6 flex snap-x gap-6 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-6 sm:gap-6 sm:overflow-visible sm:px-0">
          {items.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, ease: luxuryEase, delay: i * 0.07 }}
              className="w-28 shrink-0 snap-start sm:w-auto"
            >
              <Link href={cat.href} className="group flex flex-col items-center">
                <div className="relative aspect-square w-full overflow-hidden rounded-full bg-surface ring-1 ring-transparent ring-offset-4 transition-all duration-500 group-hover:ring-foreground/30">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(min-width: 640px) 15vw, 30vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                </div>
                <span className="mt-4 text-[11px] uppercase tracking-[0.22em] text-foreground">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
