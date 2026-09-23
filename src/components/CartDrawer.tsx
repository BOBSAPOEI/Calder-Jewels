"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { formatIDR } from "@/lib/products";
import CheckoutModal from "./CheckoutModal";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } =
    useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeCart}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="glass-panel relative flex h-full w-full max-w-md flex-col border-y-0 border-r-0"
            >
              <div className="flex items-center justify-between border-b hairline px-6 py-5">
                <h2 className="font-display text-xl text-foreground">
                  Keranjang Belanja
                </h2>
                <button
                  onClick={closeCart}
                  className="text-foreground/60 hover:text-foreground"
                  aria-label="Tutup keranjang"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center text-muted">
                    <p>Keranjang kamu masih kosong.</p>
                    <p className="mt-1 text-sm">
                      Belum masukin apa-apa nih, cek koleksinya dulu.
                    </p>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-5">
                    {items.map((item) => (
                      <li
                        key={`${item.productId}-${item.size}-${item.material}`}
                        className="flex gap-4"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-surface">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium text-foreground">
                              {item.name}
                            </p>
                            <button
                              onClick={() =>
                                removeItem(item.productId, item.size, item.material)
                              }
                              className="text-muted hover:text-red-400"
                              aria-label="Hapus item"
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                                <path d="M6 6l12 12M18 6L6 18" />
                              </svg>
                            </button>
                          </div>
                          <p className="text-xs text-muted">
                            {item.material} · Ukuran {item.size}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center border border-foreground/15">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.size,
                                    item.material,
                                    item.quantity - 1
                                  )
                                }
                                className="px-2.5 py-1 text-foreground/70 hover:text-foreground"
                              >
                                −
                              </button>
                              <span className="min-w-[1.5rem] text-center text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.size,
                                    item.material,
                                    item.quantity + 1
                                  )
                                }
                                className="px-2.5 py-1 text-foreground/70 hover:text-foreground"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              {formatIDR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t hairline px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <span className="font-display text-xl text-foreground">
                      {formatIDR(subtotal)}
                    </span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="block w-full bg-foreground py-3.5 text-center text-sm font-medium text-background transition-opacity hover:opacity-85"
                  >
                    Checkout Lengkap
                  </Link>
                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="mt-2.5 w-full border border-foreground/20 py-3 text-sm text-foreground transition-colors hover:border-foreground/50"
                  >
                    Checkout Cepat via WhatsApp
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
