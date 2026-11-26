"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatIDR, categoryToJewelVariant } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import CheckoutModal from "@/components/CheckoutModal";
import MagneticButton from "@/components/MagneticButton";
import Accordion from "@/components/Accordion";
import { SHIPPING_POINTS, CARE_POINTS } from "@/lib/service-info";

const JewelryScene = dynamic(() => import("@/components/three/JewelryScene"), {
  ssr: false,
});

export default function ProductDetail({ product }: { product: Product }) {
  const [viewMode, setViewMode] = useState<"foto" | "3d">("foto");
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [material, setMaterial] = useState(product.materials[0]);
  const [quantity, setQuantity] = useState(1);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggle: toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const cartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    price: product.price,
    size,
    material,
    quantity,
  };

  function handleAddToCart() {
    addItem(cartItem);
    openCart();
  }

  function handleBuyNow() {
    addItem(cartItem);
    setCheckoutOpen(true);
  }

  return (
    <>
      <nav className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-foreground">Beranda</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-foreground">Koleksi</Link>
        <span>/</span>
        <span className="text-foreground/70">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex gap-2">
            <button
              onClick={() => setViewMode("foto")}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                viewMode === "foto"
                  ? "bg-foreground text-background"
                  : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
              }`}
            >
              Foto
            </button>
            <button
              onClick={() => setViewMode("3d")}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors ${
                viewMode === "3d"
                  ? "bg-foreground text-background"
                  : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
              }`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.27 6.96 8.73 5.04 8.73-5.04M12 22.08V12" />
              </svg>
              Lihat 3D
            </button>
          </div>

          {viewMode === "foto" ? (
            <>
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="relative aspect-square overflow-hidden bg-surface"
              >
                <Image
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority
                  className="object-cover"
                />
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    wishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"
                  }
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/90"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill={wishlisted ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className={wishlisted ? "text-blush-deep" : "text-foreground"}
                  >
                    <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
                  </svg>
                </button>
              </motion.div>
              <div className="mt-3 flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative h-20 w-20 overflow-hidden bg-surface transition-colors ${
                      activeImage === idx
                        ? "outline outline-2 outline-offset-2 outline-foreground"
                        : ""
                    }`}
                  >
                    <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="relative aspect-square overflow-hidden bg-surface">
              <JewelryScene
                variant={categoryToJewelVariant(product.category)}
                className="h-full w-full"
              />
              <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[10px] uppercase tracking-[0.25em] text-foreground/40">
                Seret untuk memutar
              </p>
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            {product.category}
          </p>
          <h1 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <div className="flex gap-0.5 text-gold-soft">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.1 6.3 7 1-5 4.9 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-4.9 7-1z" />
                </svg>
              ))}
            </div>
            <span className="text-muted">
              {product.rating} ({product.reviewCount} ulasan)
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="font-display text-2xl text-foreground">
              {formatIDR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-muted line-through">
                {formatIDR(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-foreground/70">
            {product.description}
          </p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-wide text-muted">Material</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <button
                  key={m}
                  onClick={() => setMaterial(m)}
                  className={`px-4 py-2 text-xs transition-colors ${
                    material === m
                      ? "bg-foreground text-background"
                      : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-wide text-muted">
              {product.category === "Cincin" ? "Ukuran Cincin" : "Ukuran"}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-[3rem] px-4 py-2 text-xs transition-colors ${
                    size === s
                      ? "bg-foreground text-background"
                      : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-foreground/15">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2.5 text-foreground/70 hover:text-foreground"
              >
                −
              </button>
              <span className="min-w-[2rem] text-center text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2.5 text-foreground/70 hover:text-foreground"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex-1 border border-foreground px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              Tambah ke Keranjang
            </button>
            <MagneticButton className="flex-1">
              <button
                onClick={handleBuyNow}
                className="w-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                Beli Sekarang
              </button>
            </MagneticButton>
          </div>

          <div className="mt-10">
            <Accordion
              items={[
                {
                  title: "Detail Produk",
                  content: (
                    <ul className="flex flex-col gap-1.5">
                      <li>Kategori: {product.category}</li>
                      <li>Pilihan material: {product.materials.join(", ")}</li>
                      <li>Ukuran tersedia: {product.sizes.join(", ")}</li>
                      <li>Dikerjakan tangan di bengkel kami di Surabaya.</li>
                    </ul>
                  ),
                },
                {
                  title: "Pengiriman & Tukar Ukuran",
                  content: (
                    <>
                      <ul className="flex flex-col gap-1.5">
                        {SHIPPING_POINTS.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                      <Link
                        href="/bantuan#ukuran"
                        className="mt-3 inline-block text-foreground underline underline-offset-4"
                      >
                        Lihat panduan ukuran
                      </Link>
                    </>
                  ),
                },
                {
                  title: "Perawatan",
                  content: (
                    <ul className="flex flex-col gap-1.5">
                      {CARE_POINTS.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
