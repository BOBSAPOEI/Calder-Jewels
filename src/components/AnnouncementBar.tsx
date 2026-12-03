"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  { text: "Gratis ongkir & asuransi ke seluruh Indonesia", href: "/bantuan#pengiriman" },
  { text: "Grafir nama gratis untuk pesanan cincin bulan ini", href: "/products?category=Cincin" },
  { text: "Order pertama? Pakai kode CALDER10", href: "/products" },
  { text: "Kado sudah dibungkus — siap diberikan", href: "/gifts" },
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 4500);
    return () => clearInterval(id);
  }, [paused]);

  const step = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + MESSAGES.length) % MESSAGES.length);

  return (
    <div
      className="relative z-50 bg-foreground text-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 lg:px-8">
        <button
          onClick={() => step(-1)}
          aria-label="Pesan sebelumnya"
          className="p-1 text-background/60 transition-colors hover:text-background"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="relative h-full flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Link
                href={MESSAGES[index].href}
                className="truncate text-[10px] uppercase tracking-[0.22em] text-background/90 hover:text-background sm:text-[11px]"
              >
                {MESSAGES[index].text}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <button
          onClick={() => step(1)}
          aria-label="Pesan berikutnya"
          className="p-1 text-background/60 transition-colors hover:text-background"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
