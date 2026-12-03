"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { COLLECTIONS } from "@/lib/collections";
import { luxuryEase } from "@/lib/motion";

/**
 * Interactive collection picker: hovering a collection name swaps the
 * large editorial image and its story — a maison-style "meaning" index.
 */
export default function CollectionsShowcase() {
  const [active, setActive] = useState(0);
  const col = COLLECTIONS[active];

  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="eyebrow">Koleksi Calder</p>
          <h2 className="mt-3 font-display text-4xl font-light leading-tight text-foreground sm:text-5xl">
            Setiap koleksi
            <br />
            <em className="italic">punya makna</em>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            Kami mengelompokkan perhiasan bukan hanya dari bentuknya, tapi dari cerita yang ingin kamu
            bawa. Pilih yang paling dekat dengan momenmu.
          </p>

          <ul className="mt-10 border-t hairline">
            {COLLECTIONS.map((c, i) => (
              <li key={c.slug} className="border-b hairline">
                <Link
                  href={`/collections/${c.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center justify-between py-5"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="text-[10px] tracking-[0.2em] text-muted">0{i + 1}</span>
                    <span
                      className={`font-display text-3xl transition-all duration-500 ${
                        active === i ? "translate-x-2 text-foreground" : "text-foreground/40"
                      }`}
                    >
                      {c.name}
                    </span>
                  </span>
                  <span
                    className={`hidden text-[10px] uppercase tracking-[0.22em] transition-opacity duration-500 sm:block ${
                      active === i ? "text-foreground opacity-100" : "opacity-0"
                    }`}
                  >
                    {c.meaning}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link href={`/collections/${col.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-surface-deep">
          <AnimatePresence initial={false}>
            <motion.div
              key={col.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: luxuryEase }}
            >
              <Image src={col.image} alt={col.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={col.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: luxuryEase }}
              >
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/70">{col.meaning}</p>
                <p className="mt-3 max-w-sm font-display text-2xl leading-snug sm:text-3xl">{col.tagline}</p>
                <span className="link-underline mt-6 inline-block text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Jelajahi {col.name}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </Link>
      </div>
    </section>
  );
}
