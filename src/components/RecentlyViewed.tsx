"use client";

import { useMemo } from "react";
import { useCatalog } from "@/lib/use-catalog";
import { useRecentlyViewed } from "@/lib/recently-viewed";
import ProductCard from "./ProductCard";

export default function RecentlyViewed({
  excludeSlug,
  title = "Terakhir kamu lihat",
}: {
  excludeSlug?: string;
  title?: string;
}) {
  const { products } = useCatalog();
  const { slugs, clear } = useRecentlyViewed();

  const items = useMemo(
    () =>
      slugs
        .filter((s) => s !== excludeSlug)
        .map((s) => products.find((p) => p.slug === s))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 4),
    [slugs, products, excludeSlug]
  );

  if (items.length === 0) return null;

  return (
    <section className="border-t hairline py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow">Riwayat</p>
            <h2 className="mt-2 font-display text-3xl font-light text-foreground sm:text-4xl">{title}</h2>
          </div>
          <button onClick={clear} className="link-underline text-[11px] uppercase tracking-[0.2em] text-muted hover:text-foreground">
            Hapus riwayat
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
