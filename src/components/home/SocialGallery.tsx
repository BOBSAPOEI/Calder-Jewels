"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

const POSTS = [
  { image: "/images/products/necklace-pear-pendant-gold.jpeg", href: "/products/golden-cascade-necklace", handle: "@dinda.ayu" },
  { image: "/images/products/earrings-pave-hoop-large.jpeg", href: "/products/statement-hoop-earrings", handle: "@nadiakirana" },
  { image: "/images/products/ring-sapphire-cushion-white.jpeg", href: "/products/aurora-wedding-band", handle: "@bagas.p" },
  { image: "/images/products/bracelet-turquoise-beaded.jpeg", href: "/products/woven-gold-bangle", handle: "@sekar.lestari" },
  { image: "/images/products/necklace-layered-silver.jpeg", href: "/products/minimalist-bar-necklace", handle: "@farhan.r" },
  { image: "/images/products/earrings-drop-pear.jpeg", href: "/products/cascade-drop-earrings", handle: "@ayuningtyas" },
];

export default function SocialGallery() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="eyebrow">#CalderMoments</p>
          <h2 className="mt-3 font-display text-4xl font-light text-foreground sm:text-5xl">Dipakai oleh kalian</h2>
          <p className="mt-3 text-sm text-muted">Tandai @calderjewels untuk tampil di sini.</p>
        </div>
        <div className="grid grid-cols-3 gap-2 lg:grid-cols-6">
          {POSTS.map((p, i) => (
            <motion.div
              key={p.image}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: luxuryEase, delay: i * 0.06 }}
            >
              <Link href={p.href} className="group relative block aspect-square overflow-hidden bg-surface">
                <Image src={p.image} alt={`Dipakai oleh ${p.handle}`} fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/45 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-xs">{p.handle}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em]">Belanja tampilan</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
