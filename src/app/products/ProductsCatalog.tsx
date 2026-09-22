"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useCatalog } from "@/lib/use-catalog";
import { ProductCategory } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

const CATEGORY_FILTERS: (ProductCategory | "Semua" | "Baru")[] = [
  "Semua",
  "Baru",
  "Cincin",
  "Kalung",
  "Gelang",
  "Anting",
];

const SORT_OPTIONS = [
  { value: "featured", label: "Rekomendasi" },
  { value: "price-asc", label: "Harga: Rendah ke Tinggi" },
  { value: "price-desc", label: "Harga: Tinggi ke Rendah" },
  { value: "newest", label: "Terbaru" },
] as const;

export default function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as ProductCategory | "Baru") || "Semua";
  const { products: catalog } = useCatalog();

  const [category, setCategory] = useState<ProductCategory | "Semua" | "Baru">(
    CATEGORY_FILTERS.includes(initialCategory) ? initialCategory : "Semua"
  );
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]["value"]>("featured");

  const products = useMemo(() => {
    let list = [...catalog];
    if (category === "Baru") {
      list = list.filter((p) => p.isNew);
    } else if (category !== "Semua") {
      list = list.filter((p) => p.category === category);
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return list;
  }, [catalog, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
          {category === "Baru" ? "Baru Tiba" : "Koleksi Lengkap"}
        </p>
        <h1 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
          {category === "Baru" ? "Yang Baru Datang" : "Semua Perhiasan"}
        </h1>
        <p className="mt-3 max-w-lg text-sm text-muted">
          {catalog.length} desain yang masih kami produksi. Stok kadang habis
          — kalau ukuran yang kamu mau nggak ada, chat aja, bisa kami buatkan.
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-b hairline pb-6 sm:flex-row">
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-foreground text-background"
                  : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="input-field w-full text-xs sm:w-auto"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-background">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {products.length === 0 ? (
        <p className="py-24 text-center text-muted">
          Belum ada produk pada kategori ini.
        </p>
      ) : (
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
