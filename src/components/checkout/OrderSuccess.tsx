"use client";

import { lineKey } from "@/lib/cart-context";

import Link from "next/link";
import { motion } from "framer-motion";
import { CartItem } from "@/lib/types";
import { formatIDR } from "@/lib/products";
import { luxuryEase } from "@/lib/motion";

export default function OrderSuccess({
  orderRef,
  items,
  subtotal,
  deliveryFee,
  giftWrapFee,
  total,
  etaLabel,
  whatsappLink,
}: {
  orderRef: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  giftWrapFee: number;
  total: number;
  etaLabel: string;
  whatsappLink: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: luxuryEase }}
      className="mx-auto max-w-lg text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: luxuryEase, delay: 0.15 }}
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold-soft"
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>

      <h1 className="mt-6 font-display text-3xl text-foreground">
        Pembayaran Berhasil (Simulasi)
      </h1>
      <p className="mt-2 text-sm text-muted">
        Nomor pesanan <span className="font-medium text-foreground">#{orderRef}</span>.
        Estimasi tiba {etaLabel}.
      </p>

      <div className="mt-8 border border-foreground/10 bg-surface p-6 text-left">
        <p className="text-xs uppercase tracking-wide text-muted">Struk Digital</p>
        <ul className="mt-3 flex flex-col gap-2 text-sm text-foreground/80">
          {items.map((item) => (
            <li key={lineKey(item)} className="flex justify-between">
              <span>
                {item.name} x{item.quantity}
              </span>
              <span>{formatIDR(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-1.5 border-t hairline pt-4 text-sm">
          <div className="flex justify-between text-foreground/70">
            <span>Subtotal</span>
            <span>{formatIDR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-foreground/70">
            <span>Ongkir</span>
            <span>{deliveryFee === 0 ? "Gratis" : formatIDR(deliveryFee)}</span>
          </div>
          {giftWrapFee > 0 && (
            <div className="flex justify-between text-foreground/70">
              <span>Gift wrap</span>
              <span>{formatIDR(giftWrapFee)}</span>
            </div>
          )}
          <div className="mt-1 flex justify-between text-base font-medium text-foreground">
            <span>Total</span>
            <span>{formatIDR(total)}</span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted">
        Ini simulasi checkout untuk demo — supaya pesanan kamu benar-benar
        diproses, kirim konfirmasi ini ke admin lewat WhatsApp.
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Kirim Konfirmasi ke WhatsApp
        </a>
        <Link
          href="/"
          className="border border-foreground/20 px-6 py-3 text-sm text-foreground transition-colors hover:border-foreground/50"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </motion.div>
  );
}
