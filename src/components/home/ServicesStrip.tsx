"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

export const SERVICES = [
  {
    title: "Gratis Ongkir & Asuransi",
    body: "Ke seluruh Indonesia, 3–5 hari kerja.",
    href: "/bantuan#pengiriman",
    icon: (
      <>
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </>
    ),
  },
  {
    title: "Grafir Personal",
    body: "Inisial atau tanggal, hingga 12 karakter.",
    href: "/products?category=Cincin",
    icon: (
      <>
        <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
        <path d="m13.5 6.5 4 4" />
      </>
    ),
  },
  {
    title: "Kotak Hadiah Calder",
    body: "Dibungkus rapi dengan kartu ucapan.",
    href: "/gifts",
    icon: (
      <>
        <rect x="3" y="9" width="18" height="12" />
        <path d="M3 13h18M12 9v12" />
        <path d="M12 9S9 3 6.5 5 9 9 12 9Zm0 0s3-6 5.5-4S15 9 12 9Z" />
      </>
    ),
  },
  {
    title: "Tukar Ukuran 14 Hari",
    body: "Gratis, tanpa pertanyaan rumit.",
    href: "/bantuan#ukuran",
    icon: (
      <>
        <path d="M4 12a8 8 0 0 1 14-5.3L20 9" />
        <path d="M20 4v5h-5" />
        <path d="M20 12a8 8 0 0 1-14 5.3L4 15" />
        <path d="M4 20v-5h5" />
      </>
    ),
  },
];

export default function ServicesStrip() {
  return (
    <section className="border-y hairline">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: luxuryEase, delay: i * 0.08 }}
            className={`border-foreground/10 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""} ${
              i === 1 ? "lg:border-r" : ""
            }`}
          >
            <Link href={s.href} className="group flex flex-col items-center px-4 py-10 text-center transition-colors hover:bg-surface">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" className="text-foreground">
                {s.icon}
              </svg>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">{s.title}</p>
              <p className="mt-2 text-xs text-muted">{s.body}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
