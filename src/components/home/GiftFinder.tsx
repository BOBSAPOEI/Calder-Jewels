"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BUDGETS, OCCASIONS } from "@/lib/collections";
import { luxuryEase } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

export default function GiftFinder() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Panduan hadiah"
          title="Hadiah untuk setiap momen"
          body="Semua hadiah dikirim dalam kotak Calder dengan kartu ucapan tulisan tangan — tanpa label harga di dalamnya."
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {OCCASIONS.map((o, i) => (
            <motion.div
              key={o.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, ease: luxuryEase, delay: i * 0.1 }}
            >
              <Link href={`/gifts?occasion=${o.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-surface">
                  <Image
                    src={o.image}
                    alt={o.label}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="font-display text-xl leading-tight sm:text-2xl">{o.label}</p>
                    <p className="mt-1 hidden text-xs text-white/75 sm:block">{o.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 border-y hairline py-8 sm:flex-row sm:justify-center sm:gap-10">
          <span className="eyebrow">Belanja berdasarkan budget</span>
          <div className="flex flex-wrap justify-center gap-3">
            {BUDGETS.map((b) => (
              <Link
                key={b.slug}
                href={`/gifts?budget=${b.slug}`}
                className="border hairline px-5 py-2.5 text-xs text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                {b.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
