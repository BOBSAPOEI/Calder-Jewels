"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatIDR } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { luxuryEase } from "@/lib/motion";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: luxuryEase }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative aspect-square overflow-hidden bg-surface">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110"
          />

          <button
            onClick={quickAdd}
            className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center bg-foreground text-background opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            aria-label={`Tambah ${product.name} ke keranjang`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6h15l-1.5 9h-12z" />
              <path d="M6 6 5 3H2" />
              <path d="M9.5 11v3M14.5 11v3" />
            </svg>
          </button>
        </div>

        <div className="pt-3">
          {(product.isNew || product.compareAtPrice) && (
            <p className="text-xs text-muted">
              {product.isNew ? "Baru" : "Sale"}
            </p>
          )}
          <h3 className="mt-0.5 text-sm font-semibold text-foreground">
            {product.name}
          </h3>
          <p className="text-xs text-muted">{product.category}</p>
          <div className="mt-1.5 flex items-center gap-2">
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
