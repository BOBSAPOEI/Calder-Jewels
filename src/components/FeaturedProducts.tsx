"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCatalog } from "@/lib/use-catalog";
import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import SectionHeading from "./home/SectionHeading";

const TABS = [
  { key: "new", label: "Baru Tiba", href: "/products?category=Baru" },
  { key: "best", label: "Terlaris", href: "/products?sort=bestseller" },
  { key: "sale", label: "Penawaran", href: "/products?sale=1" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function pick(catalog: Product[], tab: TabKey) {
  if (tab === "new") {
    const fresh = catalog.filter((p) => p.isNew);
    const rest = catalog.filter((p) => !p.isNew && p.isFeatured);
    return [...fresh, ...rest].slice(0, 8);
  }
  if (tab === "best") return [...catalog].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
  return catalog.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price).slice(0, 8);
}

export default function FeaturedProducts() {
  const { products: catalog } = useCatalog();
  const [tab, setTab] = useState<TabKey>("new");
  const list = useMemo(() => pick(catalog, tab), [catalog, tab]);
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: step * direction * 2, behavior: "smooth" });
  }

  const active = TABS.find((t) => t.key === tab)!;

  return (
    <section className="border-t hairline py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow="Pilihan minggu ini" title="Perhiasan yang sedang dicari" />

        <div className="mb-10 flex items-center justify-between gap-4">
          <div role="tablist" className="no-scrollbar flex gap-8 overflow-x-auto">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={`relative shrink-0 pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                  tab === t.key ? "text-foreground" : "text-foreground/45 hover:text-foreground/80"
                }`}
              >
                {t.label}
                {tab === t.key && (
                  <motion.span layoutId="tab-underline" className="absolute inset-x-0 bottom-0 h-px bg-foreground" />
                )}
              </button>
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            {[-1, 1].map((d) => (
              <button
                key={d}
                onClick={() => scrollByCards(d as 1 | -1)}
                aria-label={d === 1 ? "Geser kanan" : "Geser kiri"}
                className="flex h-10 w-10 items-center justify-center border hairline text-foreground transition-colors hover:border-foreground"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d={d === 1 ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            ref={trackRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 lg:mx-0 lg:px-0"
          >
            {list.length === 0 ? (
              <p className="py-16 text-sm text-muted">Belum ada produk di kategori ini.</p>
            ) : (
              list.map((p) => (
                <div key={p.id} data-card className="w-[62%] shrink-0 snap-start sm:w-[38%] lg:w-[calc((100%-72px)/4)]">
                  <ProductCard product={p} />
                </div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <Link href={active.href} className="btn-outline">
            Lihat semua {active.label.toLowerCase()}
          </Link>
        </div>
      </div>
    </section>
  );
}
