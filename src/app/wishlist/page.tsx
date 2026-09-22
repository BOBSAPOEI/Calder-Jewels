"use client";

import Link from "next/link";
import { useWishlist } from "@/lib/wishlist-context";
import { useCatalog } from "@/lib/use-catalog";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { items } = useWishlist();
  const { products: catalog } = useCatalog();
  const products = items
    .map((item) => catalog.find((p) => p.slug === item.slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
          Tersimpan
        </p>
        <h1 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">
          Wishlist Kamu
        </h1>
        <p className="mt-3 max-w-lg text-sm text-muted">
          {products.length > 0
            ? `${products.length} produk tersimpan. Klik ikon hati lagi untuk menghapus.`
            : "Belum ada yang disimpan. Klik ikon hati di produk yang kamu suka."}
        </p>
      </div>

      {products.length === 0 ? (
        <div className="mt-14 flex justify-center">
          <Link
            href="/products"
            className="bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Jelajahi Koleksi
          </Link>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
