"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, fadeUp, staggerDelay } from "@/lib/motion";
import { WORKSHOP, MEETUP_CITIES } from "@/lib/stores";

export default function StoresFinder() {
  const waLink = `https://wa.me/${WORKSHOP.phone.replace(/\D/g, "")}`;

  return (
    <div>
      <motion.div {...fadeIn} className="relative h-[52vh] min-h-[360px] w-full overflow-hidden">
        <Image
          src="/images/stores/flagship-storefront.png"
          alt="Showroom Calder Jewels"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 lg:px-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            Kalau Mau Lihat Langsung
          </p>
          <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">
            Mampir ke Bengkel Kami
          </h1>
        </div>
      </motion.div>

      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 lg:py-20">
        <motion.div {...fadeUp}>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Kami cuma punya satu tempat — bengkel sekaligus showroom kecil di
            Surabaya. Nggak ada cabang, jadi kalau mau datang, kabari dulu
            lewat WhatsApp biar kami pastikan ada orang di tempat.
          </p>
        </motion.div>

        <motion.div
          {...fadeUp}
          {...staggerDelay(1)}
          className="mt-8 border border-foreground/10 bg-surface p-6"
        >
          <h2 className="font-display text-lg text-foreground">
            {WORKSHOP.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {WORKSHOP.address}
          </p>
          <p className="mt-1 text-xs text-muted">{WORKSHOP.hours}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/70">
            {WORKSHOP.note}
          </p>
          <div className="mt-4 flex gap-4 text-xs">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${WORKSHOP.name}, ${WORKSHOP.address}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Lihat di Peta
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold-soft underline-offset-4 hover:underline"
            >
              Chat WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div {...fadeUp} {...staggerDelay(2)} className="mt-12">
          <h2 className="font-display text-lg text-foreground">
            Di Luar Surabaya?
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            Kadang kami ada acara atau ketemuan di kota-kota ini kalau lagi
            ada pesanan yang cukup banyak dari sana. Bukan jadwal tetap —
            japri aja dulu, nanti kami kabari kalau kebetulan ada rencana ke
            kotamu.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {MEETUP_CITIES.map((city) => (
              <span
                key={city}
                className="border border-foreground/15 px-3 py-1.5 text-xs text-foreground/70"
              >
                {city}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
