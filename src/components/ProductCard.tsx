"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatIDR } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useQuickView } from "@/lib/quickview-context";
import { collectionOf, swatchFor } from "@/lib/collections";
import { luxuryEase } from "@/lib/motion";

export function productBadge(product: Product) {
  if (product.compareAtPrice && product.compareAtPrice > product.price) {
    const pct = Math.round((1 - product.price / product.compareAtPrice) * 100);
    return { label: `−${pct}%`, tone: "sale" as const };
  }
  if (product.isNew) return { label: "Baru", tone: "new" as const };
  if (product.reviewCount >= 120) return { label: "Terlaris", tone: "best" as const };
  return null;
}

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { open } = useQuickView();
  const [material, setMaterial] = useState(product.materials[0]);
  const wishlisted = isWishlisted(product.id);
  const badge = productBadge(product);
  const collection = collectionOf(product);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size: product.sizes[0],
      material: material ?? product.materials[0],
      quantity: 1,
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: luxuryEase }}
      className="group relative"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={`object-cover transition-all duration-[1100ms] ease-out group-hover:scale-[1.04] ${
              product.images[1] ? "group-hover:opacity-0" : ""
            }`}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="scale-[1.04] object-cover opacity-0 transition-all duration-[1100ms] ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}

          {badge && (
            <span
              className={`absolute left-3 top-3 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] ${
                badge.tone === "sale"
                  ? "bg-blush-deep text-white"
                  : badge.tone === "new"
                    ? "bg-background text-foreground"
                    : "bg-foreground text-background"
              }`}
            >
              {badge.label}
            </span>
          )}

          <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 gap-2 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
            <button
              onClick={quickAdd}
              className="flex-1 bg-foreground py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-[#2b2b2b]"
            >
              Tambah ke Tas
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                open(product);
              }}
              aria-label={`Lihat cepat ${product.name}`}
              className="flex w-11 items-center justify-center bg-background text-foreground transition-colors hover:bg-surface"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>
      </Link>

      <button
        onClick={() => toggle(product)}
        aria-label={wishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"}
        aria-pressed={wishlisted}
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center text-foreground transition-transform hover:scale-110"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={wishlisted ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.4"
          className={wishlisted ? "text-blush-deep" : ""}
        >
          <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
        </svg>
      </button>

      <div className="pt-4">
        <div className="flex items-center gap-1.5">
          {product.materials.slice(0, 4).map((m) => (
            <button
              key={m}
              onClick={() => setMaterial(m)}
              title={m}
              aria-label={`Material ${m}`}
              className={`h-3.5 w-3.5 rounded-full ring-offset-2 transition-shadow ${
                material === m ? "ring-1 ring-foreground" : "ring-0"
              }`}
              style={{ background: swatchFor(m) }}
            />
          ))}
          {product.materials.length > 0 && (
            <span className="ml-1 text-[10px] text-muted">{material}</span>
          )}
        </div>
        <Link href={`/products/${product.slug}`} className="block">
          {collection && (
            <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-muted">{collection.name}</p>
          )}
          <h3 className={`${collection ? "mt-1" : "mt-3"} text-[15px] leading-snug text-foreground`}>
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-sm font-medium text-foreground">{formatIDR(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted line-through">{formatIDR(product.compareAtPrice)}</span>
            )}
          </div>
          {product.reviewCount > 0 && (
            <div className="mt-1.5 flex items-center gap-1 text-[11px] text-muted">
              <Stars rating={product.rating} size={10} />
              <span>({product.reviewCount})</span>
            </div>
          )}
        </Link>
      </div>
    </motion.div>
  );
}

export function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-0.5 text-foreground" aria-label={`Rating ${rating} dari 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox="0 0 24 24" className="absolute inset-0 text-foreground/20" fill="currentColor">
              <path d="M12 2l3.1 6.3 7 1-5 4.9 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-4.9 7-1z" />
            </svg>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.1 6.3 7 1-5 4.9 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-4.9 7-1z" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}
