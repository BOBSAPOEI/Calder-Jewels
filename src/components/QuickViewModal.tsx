"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useQuickView } from "@/lib/quickview-context";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { formatIDR } from "@/lib/products";
import { luxuryEase } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

export default function QuickViewModal() {
  const { product, close } = useQuickView();
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const [size, setSize] = useState<string | null>(null);
  const [material, setMaterial] = useState<string | null>(null);

  const activeSize = size ?? product?.sizes[0] ?? "";
  const activeMaterial = material ?? product?.materials[0] ?? "";

  function handleClose() {
    close();
    setSize(null);
    setMaterial(null);
  }

  function handleAddToCart() {
    if (!product) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size: activeSize,
      material: activeMaterial,
      quantity: 1,
    });
    openCart();
    handleClose();
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.4, ease: luxuryEase }}
            className="glass-panel relative grid w-full max-w-2xl gap-0 overflow-hidden sm:grid-cols-2"
          >
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground/70 hover:text-foreground"
              aria-label="Tutup"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="relative aspect-square bg-surface sm:aspect-auto">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
                {product.category}
              </p>
              <h2 className="mt-2 font-display text-2xl text-foreground">
                {product.name}
              </h2>
              <div className="mt-2 flex items-center gap-2">
                <span className="font-display text-xl text-foreground">
                  {formatIDR(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-muted line-through">
                    {formatIDR(product.compareAtPrice)}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                {product.description}
              </p>

              <div className="mt-5">
                <p className="text-xs uppercase tracking-wide text-muted">Material</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.materials.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMaterial(m)}
                      className={`px-3 py-1.5 text-xs transition-colors ${
                        activeMaterial === m
                          ? "bg-foreground text-background"
                          : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-muted">Ukuran</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-[2.75rem] px-3 py-1.5 text-xs transition-colors ${
                        activeSize === s
                          ? "bg-foreground text-background"
                          : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <MagneticButton className="flex-1">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
                  >
                    Tambah ke Keranjang
                  </button>
                </MagneticButton>
                <button
                  onClick={() => toggle(product)}
                  aria-label="Wishlist"
                  className="flex h-11 w-11 shrink-0 items-center justify-center border border-foreground/15 hover:border-foreground"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill={isWishlisted(product.id) ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className={isWishlisted(product.id) ? "text-blush-deep" : "text-foreground"}
                  >
                    <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
                  </svg>
                </button>
              </div>

              <Link
                href={`/products/${product.slug}`}
                onClick={handleClose}
                className="mt-4 text-center text-xs text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                Lihat detail lengkap & versi 3D →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
