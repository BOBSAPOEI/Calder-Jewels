"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { useWishlist } from "@/lib/wishlist-context";
import { luxuryEase } from "@/lib/motion";

const MEGA_COLUMNS = [
  {
    title: "Kategori",
    links: [
      { href: "/products?category=Cincin", label: "Cincin" },
      { href: "/products?category=Kalung", label: "Kalung" },
      { href: "/products?category=Gelang", label: "Gelang" },
      { href: "/products?category=Anting", label: "Anting" },
    ],
  },
  {
    title: "Mulai dari sini",
    links: [
      { href: "/products?category=Baru", label: "Baru tiba" },
      { href: "/products", label: "Semua koleksi" },
      { href: "/bantuan#ukuran", label: "Panduan ukuran" },
      { href: "/stores", label: "Mampir ke bengkel" },
    ],
  },
];

const MEGA_FEATURES = [
  {
    href: "/products?category=Kalung",
    image: "/images/products/necklace-halo-velvet.jpeg",
    label: "Koleksi Halo",
  },
  {
    href: "/products?category=Cincin",
    image: "/images/products/ring-blue-cushion-black.jpeg",
    label: "Cincin statement",
  },
];

const NAV_LINKS = [
  { href: "/products?category=Baru", label: "Baru" },
  { href: "/products", label: "Koleksi" },
  { href: "/products?category=Cincin", label: "Cincin" },
  { href: "/products?category=Kalung", label: "Kalung" },
  { href: "/products?category=Gelang", label: "Gelang" },
  { href: "/products?category=Anting", label: "Anting" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, profile, isAdmin, signOut } = useAuth();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  async function handleSignOut() {
    await signOut();
    setAccountOpen(false);
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-foreground px-4 py-2 text-center text-[10px] uppercase tracking-[0.12em] text-background/90 sm:text-[11px] sm:tracking-[0.2em]">
        Order pertama? Ongkir kami tanggung — pakai kode{" "}
        <span className="font-semibold">CALDER10</span>
      </div>
      <div
        className="relative border-b hairline bg-background"
        onMouseLeave={() => setMegaOpen(false)}
      >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <div className="flex items-center gap-4 md:gap-10">
          <button
            className="flex h-9 w-9 items-center justify-center text-foreground md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Buka menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <Link href="/" className="whitespace-nowrap font-display text-xl tracking-wide text-foreground">
            Calder <span className="text-gradient-gold">Jewels</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onMouseEnter={() => setMegaOpen(link.label === "Koleksi")}
                onFocus={() => setMegaOpen(link.label === "Koleksi")}
                onClick={() => setMegaOpen(false)}
                className="group relative text-sm text-foreground/75 transition-colors duration-500 hover:text-foreground"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-500 ease-out group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Link
            href="/stores"
            className="hidden items-center gap-1.5 px-2 text-sm text-foreground/75 transition-colors hover:text-foreground sm:flex"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="11" r="2.5" />
              <path d="M12 21s7-6.2 7-11.2C19 5.9 15.9 3 12 3S5 5.9 5 9.8C5 14.8 12 21 12 21Z" />
            </svg>
            Toko Kami
          </Link>

          <div className="relative">
            {user ? (
              <>
                <button
                  onClick={() => setAccountOpen((v) => !v)}
                  aria-label="Akun"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-xs font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  {(profile?.full_name || profile?.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 border border-foreground/10 bg-background py-2 shadow-lg">
                    <p className="truncate px-4 py-1.5 text-xs text-muted">
                      {profile?.full_name || profile?.email || profile?.phone}
                    </p>
                    <Link
                      href="/profile"
                      onClick={() => setAccountOpen(false)}
                      className="block px-4 py-2 text-sm text-foreground hover:bg-surface"
                    >
                      Profil Saya
                    </Link>
                    {isAdmin && (
                      <>
                        <Link
                          href="/admin"
                          onClick={() => setAccountOpen(false)}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-surface"
                        >
                          Dashboard Admin
                        </Link>
                        <Link
                          href="/admin/products"
                          onClick={() => setAccountOpen(false)}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-surface"
                        >
                          Kelola Produk
                        </Link>
                      </>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="block w-full px-4 py-2 text-left text-sm text-foreground hover:bg-surface"
                    >
                      Keluar
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                href="/login"
                aria-label="Masuk"
                className="flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-gold-soft"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21a8 8 0 1 0-16 0" />
                  <circle cx="12" cy="8" r="4.5" />
                </svg>
              </Link>
            )}
          </div>

          <Link
            href="/wishlist"
            aria-label="Buka wishlist"
            className="relative flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-blush-deep"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-blush-deep text-[10px] font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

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
        </div>
      </nav>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: luxuryEase }}
            className="absolute inset-x-0 top-full hidden border-b hairline bg-background shadow-[0_30px_60px_-30px_rgba(22,20,15,0.25)] md:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-[1fr_1fr_2fr] gap-12 px-6 py-12 lg:px-8">
              {MEGA_COLUMNS.map((col) => (
                <div key={col.title}>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-muted">
                    {col.title}
                  </p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          href={l.href}
                          onClick={() => setMegaOpen(false)}
                          className="font-display text-lg text-foreground/80 transition-colors hover:text-foreground"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="grid grid-cols-2 gap-6">
                {MEGA_FEATURES.map((f) => (
                  <Link
                    key={f.label}
                    href={f.href}
                    onClick={() => setMegaOpen(false)}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                      <Image
                        src={f.image}
                        alt={f.label}
                        fill
                        sizes="20vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-foreground">
                      {f.label}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gold"
      />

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
            <Link
              href="/stores"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 text-sm text-foreground/80"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="11" r="2.5" />
                <path d="M12 21s7-6.2 7-11.2C19 5.9 15.9 3 12 3S5 5.9 5 9.8C5 14.8 12 21 12 21Z" />
              </svg>
              Toko Kami
            </Link>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
