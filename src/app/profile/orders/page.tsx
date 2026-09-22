"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { ADMIN_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export default function OrdersPage() {
  return (
    <motion.div {...fadeUp}>
      <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
        Akun Saya
      </p>
      <h1 className="mt-3 font-display text-3xl text-foreground">
        Pesanan Saya
      </h1>

      <div className="mt-8 max-w-md border border-foreground/10 bg-surface p-6">
        <p className="text-sm leading-relaxed text-foreground/70">
          Pesanan di Calder Jewels diproses langsung lewat WhatsApp, jadi
          riwayat pesanan kamu ada di percakapan chat, bukan di sini.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">
          Kalau mau tanya status pesanan yang sudah jalan, chat langsung —
          biasanya dibalas di bawah 1 jam pada jam kerja.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Halo Calder Jewels, saya mau tanya status pesanan saya."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Tanya via WhatsApp
          </a>
          <Link
            href="/products"
            className="border border-foreground/20 px-5 py-2.5 text-sm text-foreground transition-colors hover:border-foreground/50"
          >
            Lihat Koleksi
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
