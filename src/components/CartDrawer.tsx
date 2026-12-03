"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { lineKey, useCart } from "@/lib/cart-context";
import { useCatalog } from "@/lib/use-catalog";
import { formatIDR } from "@/lib/products";
import { luxuryEase } from "@/lib/motion";
import CheckoutModal from "./CheckoutModal";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, count, addItem } = useCart();
  const { products } = useCatalog();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  const suggestions = useMemo(() => {
    const inCart = new Set(items.map((i) => i.productId));
    const cats = new Set(
      items.map((i) => products.find((p) => p.id === i.productId)?.category).filter(Boolean)
    );
    return products
      .filter((p) => !inCart.has(p.id) && (cats.size === 0 || !cats.has(p.category)))
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 3);
  }, [items, products]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[65] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/45" onClick={closeCart} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: luxuryEase }}
              className="relative flex h-full w-full max-w-md flex-col bg-background"
              role="dialog"
              aria-label="Tas belanja"
            >
              <div className="flex items-center justify-between border-b hairline px-6 py-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-foreground">
                  Tas Belanja {count > 0 && <span className="text-muted">({count})</span>}
                </h2>
                <button onClick={closeCart} className="text-foreground/60 hover:text-foreground" aria-label="Tutup tas belanja">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              {items.length > 0 && (
                <div className="border-b hairline bg-surface px-6 py-3 text-center text-xs text-foreground/80">
                  <span className="mr-2">✓</span>Pesananmu mendapat gratis ongkir, asuransi & kotak hadiah Calder.
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.9" className="text-foreground/40">
                      <path d="M5 8h14l-1 13H6L5 8Z" />
                      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    </svg>
                    <p className="mt-5 font-display text-2xl text-foreground">Tas belanjamu masih kosong</p>
                    <p className="mt-2 text-sm text-muted">Temukan perhiasan yang akan kamu pakai setiap hari.</p>
                    <Link href="/products" onClick={closeCart} className="btn-primary mt-8">
                      Mulai Belanja
                    </Link>
                    <div className="mt-6 flex gap-5 text-[11px] uppercase tracking-[0.18em]">
                      <Link href="/products?category=Baru" onClick={closeCart} className="link-underline">Baru tiba</Link>
                      <Link href="/gifts" onClick={closeCart} className="link-underline">Hadiah</Link>
                    </div>
                  </div>
                ) : (
                  <>
                    <ul className="flex flex-col divide-y divide-foreground/10">
                      {items.map((item) => {
                        const key = lineKey(item);
                        return (
                          <li key={key} className="flex gap-4 py-5 first:pt-0">
                            <Link href={`/products/${item.slug}`} onClick={closeCart} className="relative h-28 w-24 shrink-0 overflow-hidden bg-surface">
                              <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                            </Link>
                            <div className="flex flex-1 flex-col">
                              <div className="flex items-start justify-between gap-2">
                                <Link href={`/products/${item.slug}`} onClick={closeCart} className="text-sm text-foreground hover:underline">
                                  {item.name}
                                </Link>
                                <span className="shrink-0 text-sm text-foreground">{formatIDR(item.price * item.quantity)}</span>
                              </div>
                              <p className="mt-1 text-xs text-muted">
                                {item.material} · Ukuran {item.size}
                              </p>
                              {item.engraving && (
                                <p className="mt-1 text-xs text-muted">
                                  Grafir: <span className="font-display italic text-foreground">“{item.engraving}”</span>
                                </p>
                              )}
                              <div className="mt-auto flex items-center justify-between pt-3">
                                <div className="flex items-center border hairline">
                                  <button
                                    onClick={() => updateQuantity(key, item.quantity - 1)}
                                    aria-label="Kurangi"
                                    className="px-3 py-1 text-foreground/70 hover:text-foreground"
                                  >
                                    −
                                  </button>
                                  <span className="min-w-[1.5rem] text-center text-xs">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(key, item.quantity + 1)}
                                    aria-label="Tambah"
                                    className="px-3 py-1 text-foreground/70 hover:text-foreground"
                                  >
                                    +
                                  </button>
                                </div>
                                <button
                                  onClick={() => removeItem(key)}
                                  className="text-[11px] uppercase tracking-[0.15em] text-muted underline-offset-4 hover:text-foreground hover:underline"
                                >
                                  Hapus
                                </button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>

                    {suggestions.length > 0 && (
                      <div className="mt-8 border-t hairline pt-6">
                        <p className="eyebrow mb-4">Lengkapi tampilanmu</p>
                        <div className="grid grid-cols-3 gap-3">
                          {suggestions.map((p) => (
                            <div key={p.id} className="group">
                              <Link href={`/products/${p.slug}`} onClick={closeCart} className="relative block aspect-square overflow-hidden bg-surface">
                                <Image src={p.images[0]} alt={p.name} fill sizes="120px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                              </Link>
                              <p className="mt-2 line-clamp-1 text-[11px] text-foreground">{p.name}</p>
                              <p className="text-[11px] text-muted">{formatIDR(p.price)}</p>
                              <button
                                onClick={() =>
                                  addItem({
                                    productId: p.id,
                                    slug: p.slug,
                                    name: p.name,
                                    image: p.images[0],
                                    price: p.price,
                                    size: p.sizes[0],
                                    material: p.materials[0],
                                    quantity: 1,
                                  })
                                }
                                className="mt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground underline underline-offset-4"
                              >
                                + Tambah
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t hairline px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span className="text-foreground">{formatIDR(subtotal)}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-sm">
                    <span className="text-muted">Pengiriman</span>
                    <span className="text-foreground">Gratis</span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-t hairline pt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Total</span>
                    <span className="font-display text-2xl text-foreground">{formatIDR(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-right text-[11px] text-muted">
                    atau 3× {formatIDR(Math.ceil(subtotal / 3))} cicilan 0%
                  </p>
                  <Link href="/checkout" onClick={closeCart} className="btn-primary mt-5 w-full">
                    Lanjut ke Checkout
                  </Link>
                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="mt-2.5 w-full py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground underline-offset-4 hover:underline"
                  >
                    Checkout cepat via WhatsApp
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
