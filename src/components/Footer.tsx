"use client";

import Link from "next/link";
import { useState } from "react";
import { ADMIN_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useNewsletter } from "./home/Newsletter";

const COLUMNS = [
  {
    title: "Belanja",
    links: [
      { href: "/products?category=Baru", label: "Baru Tiba" },
      { href: "/products?category=Cincin", label: "Cincin" },
      { href: "/products?category=Kalung", label: "Kalung" },
      { href: "/products?category=Gelang", label: "Gelang" },
      { href: "/products?category=Anting", label: "Anting" },
      { href: "/collections", label: "Koleksi" },
      { href: "/gifts", label: "Hadiah" },
    ],
  },
  {
    title: "Layanan Pelanggan",
    links: [
      { href: "/bantuan", label: "Pusat Bantuan" },
      { href: "/bantuan#ukuran", label: "Panduan Ukuran" },
      { href: "/bantuan#pengiriman", label: "Pengiriman & Retur" },
      { href: "/bantuan#perawatan", label: "Perawatan Perhiasan" },
      { href: "/bantuan#faq", label: "FAQ" },
      { href: "/profile/orders", label: "Lacak Pesanan" },
    ],
  },
  {
    title: "Maison Calder",
    links: [
      { href: "/maison", label: "Kisah Kami" },
      { href: "/maison#savoir-faire", label: "Savoir-faire" },
      { href: "/maison#janji", label: "Janji Kami" },
      { href: "/stores", label: "Butik & Bengkel" },
      { href: "/profile", label: "Akun Saya" },
      { href: "/wishlist", label: "Wishlist" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5" />,
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M10.5 20 12 13.5m0 0c.5 1 1.5 1.5 2.5 1.5 2 0 3.5-2 3.5-4.5S16 6 12.5 6 7 8.5 7 10.5c0 1 .5 2 1 2.5M12 13.5c-.3-1-.2-2.5.5-3.5" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${ADMIN_WHATSAPP_NUMBER}`,
    icon: (
      <>
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2L9 9.5Z" />
      </>
    ),
  },
];

const PAYMENTS = ["VISA", "Mastercard", "BCA", "Mandiri", "QRIS", "GoPay", "OVO"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [openCol, setOpenCol] = useState<string | null>(null);
  const { status, subscribe } = useNewsletter();

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-8 lg:pt-20">
        {/* Top: brand + newsletter */}
        <div className="grid gap-12 border-b border-background/10 pb-14 lg:grid-cols-2">
          <div>
            <p className="font-display text-4xl tracking-[0.3em]">CALDER</p>
            <p className="mt-2 text-[9px] uppercase tracking-[0.55em] text-background/50">Jewels · Surabaya · Sejak 2019</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-background/60">
              Maison perhiasan kecil yang mengerjakan setiap karya dengan tangan. Butuh bantuan memilih? Penasihat
              kami siap membantu lewat WhatsApp.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border border-background/20 text-background/80 transition-colors hover:border-background hover:text-background"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="lg:pl-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-background/50">Calder Circle</p>
            <p className="mt-3 font-display text-3xl font-light">Koleksi baru & undangan privat, langsung ke inbox.</p>
            {status === "done" ? (
              <p className="mt-6 text-sm text-background/80">
                Terima kasih! Kode <span className="font-semibold">CALDER10</span> sudah aktif.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  subscribe(email);
                }}
                className="mt-6 flex border-b border-background/40 focus-within:border-background"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Alamat email"
                  aria-label="Alamat email newsletter"
                  className="w-full bg-transparent py-3 text-sm text-background outline-none placeholder:text-background/40"
                />
                <button type="submit" className="shrink-0 pl-4 text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Daftar →
                </button>
              </form>
            )}
            {status === "error" && <p className="mt-2 text-xs text-blush">Masukkan alamat email yang valid.</p>}
          </div>
        </div>

        {/* Link columns */}
        <div className="grid border-b border-background/10 py-6 lg:grid-cols-4 lg:gap-10 lg:py-14">
          {COLUMNS.map((col) => (
            <div key={col.title} className="border-b border-background/10 lg:border-0">
              <button
                onClick={() => setOpenCol(openCol === col.title ? null : col.title)}
                className="flex w-full items-center justify-between py-4 text-left text-[11px] uppercase tracking-[0.3em] text-background/50 lg:pointer-events-none lg:py-0"
                aria-expanded={openCol === col.title}
              >
                {col.title}
                <span className={`transition-transform lg:hidden ${openCol === col.title ? "rotate-45" : ""}`}>+</span>
              </button>
              <ul className={`${openCol === col.title ? "flex" : "hidden"} flex-col gap-3 pb-5 text-sm lg:mt-5 lg:flex lg:pb-0`}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-background/75 transition-colors hover:text-background">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="pt-8 lg:pt-0">
            <p className="text-[11px] uppercase tracking-[0.3em] text-background/50">Butik & Bengkel</p>
            <p className="mt-5 text-sm leading-relaxed text-background/75">
              Jl. Raya Darmo No. 54
              <br />
              Wonokromo, Surabaya
            </p>
            <p className="mt-3 text-sm text-background/75">Sen–Sab, 10.00–17.00</p>
            <a href="mailto:hello@calderjewels.id" className="mt-3 block text-sm text-background/75 hover:text-background">
              hello@calderjewels.id
            </a>
            <Link href="/stores" className="mt-5 inline-block border border-background/30 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors hover:bg-background hover:text-foreground">
              Buat Janji Temu
            </Link>
          </div>
        </div>

        {/* Payments */}
        <div className="flex flex-col items-center gap-5 py-8 lg:flex-row lg:justify-between">
          <div className="flex flex-wrap justify-center gap-2">
            {PAYMENTS.map((p) => (
              <span key={p} className="border border-background/15 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-background/60">
                {p}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-background/60">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
            </svg>
            Indonesia · Bahasa Indonesia · IDR
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-background/10 py-8 text-xs text-background/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Calder Jewels. Seluruh hak dilindungi.</p>
          <div className="flex gap-6">
            <Link href="/bantuan#faq" className="hover:text-background">Syarat & Ketentuan</Link>
            <Link href="/bantuan#faq" className="hover:text-background">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
