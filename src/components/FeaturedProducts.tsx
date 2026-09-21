import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mb-12 flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            Pilihan Kami
          </p>
          <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Produk Unggulan
          </h2>
        </div>
        <Link
          href="/products"
          className="text-sm text-foreground/70 underline-offset-4 hover:text-gold-soft hover:underline"
        >
          Lihat semua koleksi →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
