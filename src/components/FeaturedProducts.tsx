"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import { useCatalog } from "@/lib/use-catalog";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const { products: catalog } = useCatalog();
  const featured = useMemo(() => {
    const marked = catalog.filter((p) => p.isFeatured);
    return (marked.length > 0 ? marked : catalog).slice(0, 8);
  }, [catalog]);
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
      <div className="mb-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            Pilihan Kami
          </p>
          <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Produk Unggulan
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="text-sm text-foreground/70 underline-offset-4 hover:text-foreground hover:underline"
          >
            Lihat semua koleksi →
          </Link>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => scrollByCards(-1)}
              aria-label="Sebelumnya"
              className="flex h-10 w-10 items-center justify-center border border-foreground/15 text-foreground transition-colors hover:border-foreground"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              onClick={() => scrollByCards(1)}
              aria-label="Berikutnya"
              className="flex h-10 w-10 items-center justify-center bg-foreground text-background"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {featured.map((product) => (
          <div
            key={product.id}
            data-card
            className="w-[62%] shrink-0 snap-start sm:w-[38%] lg:w-[23%]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
