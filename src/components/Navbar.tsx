"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/products", label: "Koleksi" },
  { href: "/products?category=Cincin", label: "Cincin" },
  { href: "/products?category=Kalung", label: "Kalung" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-blush py-2 text-center text-xs font-medium tracking-wide text-white">
        Gratis ongkir untuk pembelian pertama — pakai kode{" "}
        <span className="font-semibold">CALDER10</span>
      </div>
      <div className="border-b hairline bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <button
          className="flex h-9 w-9 items-center justify-center text-foreground md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Buka menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <Link
          href="/"
          className="font-display text-xl tracking-wide text-foreground md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          Calder <span className="text-gradient-gold">Jewels</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative text-sm text-foreground/75 transition-colors duration-500 hover:text-foreground"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-500 ease-out group-hover:w-full" />
            </Link>
          ))}
        </div>

        <button
          onClick={openCart}
          aria-label="Buka keranjang"
          className="relative flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-gold-soft"
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 6h15l-1.5 9h-12z" />
            <path d="M6 6 5 3H2" />
            <circle cx="9.5" cy="20" r="1" fill="currentColor" stroke="none" />
            <circle cx="17.5" cy="20" r="1" fill="currentColor" stroke="none" />
          </svg>
          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-foreground text-[10px] font-semibold text-background">
              {count}
            </span>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-b hairline bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-foreground/80"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
