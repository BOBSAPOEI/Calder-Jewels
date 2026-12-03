"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@/lib/types";
import { formatIDR, categoryToJewelVariant } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { trackRecentlyViewed } from "@/lib/recently-viewed";
import { ENGRAVING_FEE, ENGRAVING_MAX, collectionOf, swatchFor } from "@/lib/collections";
import { ADMIN_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { SHIPPING_POINTS, CARE_POINTS } from "@/lib/service-info";
import { luxuryEase } from "@/lib/motion";
import CheckoutModal from "@/components/CheckoutModal";
import Accordion from "@/components/Accordion";
import SizeGuideModal from "@/components/SizeGuideModal";
import { Stars, productBadge } from "@/components/ProductCard";

const JewelryScene = dynamic(() => import("@/components/three/JewelryScene"), { ssr: false });

function addBusinessDays(from: Date, days: number) {
  const d = new Date(from);
  let added = 0;
  while (added < days) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) added++;
  }
  return d;
}

export default function ProductDetail({ product }: { product: Product }) {
  const [view, setView] = useState<number | "3d">(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [material, setMaterial] = useState(product.materials[0]);
  const [quantity, setQuantity] = useState(1);
  const [engrave, setEngrave] = useState(false);
  const [engraving, setEngraving] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [delivery, setDelivery] = useState<string | null>(null);
  const [shared, setShared] = useState(false);
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  const { addItem, openCart } = useCart();
  const { isWishlisted, toggle: toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const collection = collectionOf(product);
  const badge = productBadge(product);
  const canEngrave = product.category === "Cincin" || product.category === "Gelang" || product.category === "Kalung";
  const engravingText = engrave ? engraving.trim() : "";
  const unitPrice = product.price + (engravingText ? ENGRAVING_FEE : 0);

  useEffect(() => {
    trackRecentlyViewed(product.slug);
    const fmt = (d: Date) => d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- date depends on the visitor's clock; computed after mount to avoid hydration mismatch
    setDelivery(`${fmt(addBusinessDays(now, 3))} – ${fmt(addBusinessDays(now, 5))}`);
  }, [product.slug]);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    price: unitPrice,
    size,
    material,
    quantity,
    ...(engravingText ? { engraving: engravingText } : {}),
  };

  function handleAddToCart() {
    addItem(cartItem);
    openCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    addItem(cartItem);
    setCheckoutOpen(true);
  }

  async function handleShare() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch {
      // user cancelled
    }
  }

  const waLink = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Halo Calder, saya ingin bertanya tentang ${product.name} (${material}, ukuran ${size}).`
  )}`;

  return (
    <>
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-[11px] text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Beranda</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-foreground">{product.category}</Link>
        {collection && (
          <>
            <span>/</span>
            <Link href={`/collections/${collection.slug}`} className="hover:text-foreground">{collection.name}</Link>
          </>
        )}
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div className="lg:flex lg:gap-4">
          <div className="no-scrollbar order-2 hidden flex-col gap-3 lg:flex lg:w-20">
            {product.images.map((img, idx) => (
              <button
                key={img + idx}
                onClick={() => setView(idx)}
                aria-label={`Foto ${idx + 1}`}
                className={`relative aspect-square w-20 overflow-hidden bg-surface transition-opacity ${
                  view === idx ? "opacity-100 ring-1 ring-foreground" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={img} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
            <button
              onClick={() => setView("3d")}
              aria-label="Tampilan 3D"
              className={`flex aspect-square w-20 flex-col items-center justify-center gap-1 bg-surface text-[9px] uppercase tracking-[0.15em] transition-opacity ${
                view === "3d" ? "ring-1 ring-foreground" : "opacity-60 hover:opacity-100"
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.27 6.96 8.73 5.04 8.73-5.04M12 22.08V12" />
              </svg>
              360°
            </button>
          </div>

          <div className="order-3 flex-1">
            <div className="relative aspect-square overflow-hidden bg-surface lg:aspect-[4/5]">
              <AnimatePresence mode="wait">
                {view === "3d" ? (
                  <motion.div key="3d" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <JewelryScene variant={categoryToJewelVariant(product.category)} className="h-full w-full" />
                    <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] uppercase tracking-[0.25em] text-foreground/45">
                      Seret untuk memutar
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={view}
                    className="absolute inset-0 cursor-zoom-in"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onMouseMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
                    }}
                    onMouseLeave={() => setZoom(null)}
                  >
                    <Image
                      src={product.images[view]}
                      alt={product.name}
                      fill
                      priority
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 ease-out"
                      style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {badge && (
                <span className="absolute left-4 top-4 bg-background px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground">
                  {badge.label}
                </span>
              )}

              {/* Mobile dots / arrows */}
              <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 lg:hidden">
                {[...product.images.map((_, i) => i), "3d" as const].map((v) => (
                  <button
                    key={String(v)}
                    onClick={() => setView(v)}
                    aria-label={v === "3d" ? "Tampilan 3D" : `Foto ${Number(v) + 1}`}
                    className={`h-1.5 rounded-full transition-all ${view === v ? "w-6 bg-foreground" : "w-1.5 bg-foreground/30"}`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
              <span className="hidden lg:inline">Arahkan kursor untuk memperbesar</span>
              <button onClick={() => setView(view === "3d" ? 0 : "3d")} className="link-underline uppercase tracking-[0.18em] lg:hidden">
                {view === "3d" ? "Lihat foto" : "Lihat 360°"}
              </button>
              <span>Foto asli tanpa retouch</span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-36 lg:self-start">
          {collection && (
            <Link href={`/collections/${collection.slug}`} className="eyebrow hover:text-foreground">
              Koleksi {collection.name}
            </Link>
          )}
          <h1 className="mt-3 font-display text-4xl font-light leading-tight text-foreground sm:text-5xl">{product.name}</h1>

          <a href="#ulasan" className="mt-3 inline-flex items-center gap-2 text-xs text-muted hover:text-foreground">
            <Stars rating={product.rating} size={12} />
            <span>
              {product.rating.toFixed(1)} · {product.reviewCount} ulasan
            </span>
          </a>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl text-foreground">{formatIDR(unitPrice)}</span>
            {product.compareAtPrice && (
              <>
                <span className="text-sm text-muted line-through">{formatIDR(product.compareAtPrice)}</span>
                <span className="text-xs font-semibold text-blush-deep">
                  Hemat {formatIDR(product.compareAtPrice - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-muted">
            Termasuk PPN · atau 3× {formatIDR(Math.ceil(unitPrice / 3))} cicilan 0%
          </p>

          <p className="mt-6 text-sm leading-relaxed text-foreground/75">{product.description}</p>

          {/* Material */}
          <div className="mt-8 border-t hairline pt-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
              Material: <span className="text-foreground">{material}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.materials.map((m) => (
                <button
                  key={m}
                  onClick={() => setMaterial(m)}
                  aria-label={m}
                  aria-pressed={material === m}
                  title={m}
                  className={`h-9 w-9 rounded-full ring-offset-[3px] transition-shadow ${
                    material === m ? "ring-1 ring-foreground" : "hover:ring-1 hover:ring-foreground/30"
                  }`}
                  style={{ background: swatchFor(m) }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          {product.sizes.length > 0 && product.sizes[0] !== "One Size" && (
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  {product.category === "Cincin" ? "Ukuran cincin" : "Panjang"}: <span className="text-foreground">{size}</span>
                </p>
                <button onClick={() => setGuideOpen(true)} className="link-underline text-[11px] uppercase tracking-[0.15em] text-foreground">
                  Panduan ukuran
                </button>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`border py-3 text-xs transition-colors ${
                      size === s ? "border-foreground bg-foreground text-background" : "hairline text-foreground hover:border-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Engraving */}
          {canEngrave && (
            <div className="mt-6 border hairline">
              <label className="flex cursor-pointer items-center justify-between gap-3 px-4 py-4">
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked={engrave} onChange={(e) => setEngrave(e.target.checked)} className="h-4 w-4 accent-foreground" />
                  <span className="text-sm text-foreground">Tambahkan grafir personal</span>
                </span>
                <span className="text-xs text-muted">+{formatIDR(ENGRAVING_FEE)}</span>
              </label>
              <AnimatePresence initial={false}>
                {engrave && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="border-t hairline px-4 pb-5 pt-4">
                      <div className="flex items-center gap-3">
                        <input
                          value={engraving}
                          maxLength={ENGRAVING_MAX}
                          onChange={(e) => setEngraving(e.target.value)}
                          placeholder="cth. A & R · 12.12.26"
                          className="input-field flex-1"
                          aria-label="Teks grafir"
                        />
                        <span className="w-12 text-right text-xs text-muted">
                          {engraving.length}/{ENGRAVING_MAX}
                        </span>
                      </div>
                      <div className="mt-4 flex h-16 items-center justify-center rounded-full bg-gradient-to-b from-[#f1e3c2] via-[#d7b878] to-[#b48f4a] shadow-inner">
                        <span className="font-display text-xl italic tracking-wide text-[#5a4521]/90">
                          {engraving || "Pratinjau grafir"}
                        </span>
                      </div>
                      <p className="mt-3 text-[11px] text-muted">Grafir dikerjakan tangan, menambah 2 hari kerja. Tidak dapat ditukar.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* CTA */}
          <div ref={ctaRef} className="mt-8 flex gap-3">
            <div className="flex items-center border hairline">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" className="px-4 py-3 text-foreground/70 hover:text-foreground">
                −
              </button>
              <span className="min-w-[1.75rem] text-center text-sm">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Tambah jumlah" className="px-4 py-3 text-foreground/70 hover:text-foreground">
                +
              </button>
            </div>
            <button onClick={handleAddToCart} disabled={engrave && !engravingText} className="btn-primary flex-1">
              {added ? "✓ Ditambahkan" : "Tambah ke Tas"}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"}
              aria-pressed={wishlisted}
              className="flex w-14 items-center justify-center border hairline transition-colors hover:border-foreground"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" className={wishlisted ? "text-blush-deep" : ""}>
                <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
              </svg>
            </button>
          </div>
          <button onClick={handleBuyNow} disabled={engrave && !engravingText} className="btn-outline mt-3 w-full">
            Beli Sekarang
          </button>
          {engrave && !engravingText && <p className="mt-2 text-xs text-blush-deep">Isi teks grafir atau matikan opsi grafir.</p>}

          {/* Delivery & perks */}
          <div className="mt-8 bg-surface p-5">
            <div className="flex items-start gap-3 text-sm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="mt-0.5 shrink-0">
                <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
                <circle cx="7" cy="18" r="1.6" />
                <circle cx="17" cy="18" r="1.6" />
              </svg>
              <p>
                <span className="text-foreground">Estimasi tiba {delivery ?? "3–5 hari kerja"}</span>
                <span className="block text-xs text-muted">Gratis ongkir reguler & asuransi penuh</span>
              </p>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 border-t hairline pt-4 text-xs text-foreground/75">
              <li className="flex items-center gap-2">◇ Sertifikat keaslian</li>
              <li className="flex items-center gap-2">◇ Tukar ukuran 14 hari</li>
              <li className="flex items-center gap-2">◇ Kotak hadiah Calder</li>
              <li className="flex items-center gap-2">◇ Poles ulang gratis 1 thn</li>
            </ul>
          </div>

          <div className="mt-5 flex items-center justify-between text-[11px] uppercase tracking-[0.15em]">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="link-underline text-foreground">
              Tanya penasihat via WhatsApp
            </a>
            <button onClick={handleShare} className="text-muted hover:text-foreground">
              {shared ? "Tautan disalin ✓" : "Bagikan"}
            </button>
          </div>

          <div className="mt-8">
            <Accordion
              items={[
                ...(collection
                  ? [
                      {
                        title: `Makna · ${collection.name}`,
                        content: (
                          <>
                            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{collection.meaning}</p>
                            <p className="mt-2">{collection.story}</p>
                          </>
                        ),
                      },
                    ]
                  : []),
                {
                  title: "Detail Produk",
                  content: (
                    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                      <dt className="text-muted">Kategori</dt>
                      <dd>{product.category}</dd>
                      <dt className="text-muted">Material</dt>
                      <dd>{product.materials.join(", ")}</dd>
                      <dt className="text-muted">Ukuran</dt>
                      <dd>{product.sizes.join(", ")}</dd>
                      <dt className="text-muted">Kode</dt>
                      <dd>CJ-{product.id.toUpperCase().slice(0, 6)}</dd>
                      <dt className="text-muted">Dibuat di</dt>
                      <dd>Bengkel Calder, Surabaya</dd>
                    </dl>
                  ),
                },
                {
                  title: "Pengiriman & Pengembalian",
                  content: (
                    <ul className="flex flex-col gap-1.5">
                      {SHIPPING_POINTS.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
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

      {/* Sticky add-to-bag bar */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.45, ease: luxuryEase }}
            className="fixed inset-x-0 bottom-0 z-30 border-t hairline bg-background/95 backdrop-blur"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-8">
              <div className="relative hidden h-12 w-12 shrink-0 overflow-hidden bg-surface sm:block">
                <Image src={product.images[0]} alt="" fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{product.name}</p>
                <p className="text-xs text-muted">
                  {formatIDR(unitPrice)} · {material}
                  {product.sizes[0] !== "One Size" && ` · ${size}`}
                </p>
              </div>
              <button onClick={handleAddToCart} disabled={engrave && !engravingText} className="btn-primary !px-6 sm:!px-10">
                Tambah ke Tas
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SizeGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} category={product.category} />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
