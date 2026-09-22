"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, fadeUp, staggerDelay } from "@/lib/motion";
import { STORES } from "@/lib/stores";

export default function StoresFinder() {
  const [query, setQuery] = useState("");

  const provinces = useMemo(
    () => Array.from(new Set(STORES.map((s) => s.province))).sort(),
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STORES;
    return STORES.filter(
      (s) =>
        s.city.toLowerCase().includes(q) ||
        s.province.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <motion.div {...fadeIn} className="relative h-[52vh] min-h-[360px] w-full overflow-hidden">
        <Image
          src="/images/stores/flagship-storefront.png"
          alt="Butik utama Calder Jewels"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 lg:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Kunjungi Kami
          </p>
          <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">
            Temukan Butik Terdekat
          </h1>
        </div>
      </motion.div>

      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
      <motion.div {...fadeUp}>
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          Lihat, coba, dan konsultasi langsung dengan tim kami di salah satu
          butik Calder Jewels. Cari berdasarkan kota atau provinsi.
        </p>
      </motion.div>

      <motion.div {...fadeUp} {...staggerDelay(1)} className="mt-10">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kota, misalnya Bandung atau Bali..."
          className="input-field w-full max-w-md"
          aria-label="Cari toko"
        />
        {provinces.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {provinces.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setQuery((prev) => (prev === p ? "" : p))}
                className={`px-3 py-1.5 text-xs transition-colors ${
                  query === p
                    ? "bg-foreground text-background"
                    : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.length === 0 ? (
          <p className="col-span-full py-16 text-center text-sm text-muted">
            Belum ada butik yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </p>
        ) : (
          results.map((store, i) => (
            <motion.div
              key={store.id}
              {...fadeUp}
              {...staggerDelay(i, 0.08)}
              className="flex flex-col gap-3 border border-foreground/10 bg-surface p-6"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-lg text-foreground">
                  {store.name}
                </h2>
                {store.isFlagship && (
                  <span className="shrink-0 bg-gold/15 px-2 py-0.5 text-[10px] uppercase tracking-wide text-gold-soft">
                    Butik Utama
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {store.address}
              </p>
              <div className="mt-1 flex flex-col gap-1 text-xs text-muted">
                <span>{store.hours}</span>
                <span>{store.phone}</span>
              </div>
              <div className="mt-3 flex gap-4 text-xs">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${store.name}, ${store.address}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Lihat di Peta
                </a>
                <a
                  href={`https://wa.me/${store.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-gold-soft underline-offset-4 hover:underline"
                >
                  Chat WhatsApp
                </a>
              </div>
            </motion.div>
          ))
        )}
      </div>
      </div>
    </div>
  );
}
