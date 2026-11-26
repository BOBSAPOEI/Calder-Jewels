"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatIDR } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useQuickView } from "@/lib/quickview-context";
import { luxuryEase } from "@/lib/motion";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { open } = useQuickView();
  const wishlisted = isWishlisted(product.id);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size: product.sizes[0],
      material: product.materials[0],
      quantity: 1,
    });
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    toggle(product);
  }

  function handleQuickView(e: React.MouseEvent) {
    e.preventDefault();
    open(product);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: luxuryEase }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition-all duration-[1100ms] ease-out group-hover:scale-105 ${
              product.images[1] ? "group-hover:opacity-0" : ""
            }`}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="scale-105 object-cover opacity-0 transition-all duration-[1100ms] ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}

          <button
            onClick={handleWishlist}
            aria-label={wishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={wishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.6"
              className={wishlisted ? "text-blush-deep" : "text-foreground"}
            >
              <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
            </svg>
          </button>

          <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={handleQuickView}
              className="flex h-10 w-10 items-center justify-center bg-background text-foreground shadow-lg transition-colors hover:bg-foreground hover:text-background"
              aria-label={`Lihat cepat ${product.name}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
            <button
              onClick={quickAdd}
              className="flex h-10 w-10 items-center justify-center bg-foreground text-background shadow-lg transition-colors hover:opacity-85"
              aria-label={`Tambah ${product.name} ke keranjang`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6h15l-1.5 9h-12z" />
                <path d="M6 6 5 3H2" />
                <path d="M9.5 11v3M14.5 11v3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="pt-4">
          <p className="text-[10px] uppercase tracking-[0.25em] text-muted">
            {product.isNew ? "Baru" : product.compareAtPrice ? "Sale" : product.category}
          </p>
          <h3 className="mt-1.5 font-display text-base text-foreground">
            {product.name}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm text-foreground">
              {formatIDR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted line-through">
                {formatIDR(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
