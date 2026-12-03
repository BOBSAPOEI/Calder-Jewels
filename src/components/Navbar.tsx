"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { useWishlist } from "@/lib/wishlist-context";
import { luxuryEase } from "@/lib/motion";
import { BUDGETS, COLLECTIONS, OCCASIONS } from "@/lib/collections";
import { CATEGORIES } from "@/lib/products";
import SearchOverlay from "./SearchOverlay";

type MenuKey = "perhiasan" | "koleksi" | "hadiah" | null;

const NAV: { label: string; href: string; menu?: Exclude<MenuKey, null> }[] = [
  { label: "Baru", href: "/products?category=Baru" },
  { label: "Perhiasan", href: "/products", menu: "perhiasan" },
  { label: "Koleksi", href: "/collections", menu: "koleksi" },
  { label: "Hadiah", href: "/gifts", menu: "hadiah" },
  { label: "Maison", href: "/maison" },
  { label: "Butik", href: "/stores" },
];

const MATERIAL_LINKS = ["Emas 18K", "Emas Putih", "Rose Gold", "Perak Sterling"];

export default function Navbar() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset transient UI after navigation
    setMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const close = () => setMenu(null);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-background transition-shadow duration-500 ${
          scrolled ? "shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)]" : ""
        }`}
        onMouseLeave={close}
      >
        <div className="border-b hairline">
          <div
            className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 transition-[height] duration-500 lg:px-8 ${
              scrolled ? "h-14" : "h-[4.5rem]"
            }`}
          >
            {/* Left */}
            <div className="flex items-center gap-1">
              <IconButton label="Buka menu" className="lg:hidden" onClick={() => setMobileOpen(true)}>
                <path d="M4 7h16M4 12h16M4 17h10" />
              </IconButton>
              <button
                onClick={() => setSearchOpen(true)}
                className="group hidden items-center gap-3 border-b border-transparent py-1 text-[11px] uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:border-foreground hover:text-foreground lg:flex"
              >
                <SearchIcon />
                Cari
              </button>
              <IconButton label="Cari" className="lg:hidden" onClick={() => setSearchOpen(true)}>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </IconButton>
              <Link
                href="/stores"
                className="ml-6 hidden items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-foreground xl:flex"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="12" cy="10" r="2.5" />
                  <path d="M12 21s7-6.2 7-11.2C19 5.9 15.9 3 12 3S5 5.9 5 9.8C5 14.8 12 21 12 21Z" />
                </svg>
                Temukan Butik
              </Link>
            </div>

            {/* Logo */}
            <Link href="/" className="flex flex-col items-center leading-none" aria-label="Calder Jewels — Beranda">
              <span
                className={`font-display tracking-[0.32em] text-foreground transition-all duration-500 ${
                  scrolled ? "text-xl" : "text-2xl sm:text-[1.7rem]"
                }`}
              >
                CALDER
              </span>
              <span
                className={`overflow-hidden text-[8px] uppercase tracking-[0.55em] text-muted transition-all duration-500 ${
                  scrolled ? "mt-0 max-h-0 opacity-0" : "mt-1.5 max-h-4 opacity-100"
                }`}
              >
                Jewels · Surabaya
              </span>
            </Link>

            {/* Right */}
            <HeaderActions />
          </div>

          {/* Primary nav */}
          <nav className="hidden justify-center lg:flex" aria-label="Navigasi utama">
            <ul className="flex items-center gap-10">
              {NAV.map((item) => {
                const path = item.href.split("?")[0];
                const active = item.menu === menu || (path !== "/products" && pathname.startsWith(path));
                return (
                  <li key={item.label} onMouseEnter={() => setMenu(item.menu ?? null)}>
                    <Link
                      href={item.href}
                      onFocus={() => setMenu(item.menu ?? null)}
                      className={`relative block py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
                        active ? "text-foreground" : "text-foreground/65 hover:text-foreground"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-0 bottom-0 h-px origin-center bg-foreground transition-transform duration-500 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <AnimatePresence>
          {menu && (
            <motion.div
              key="mega"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              className="absolute inset-x-0 top-full hidden border-b hairline bg-background shadow-[0_40px_60px_-40px_rgba(0,0,0,0.3)] lg:block"
            >
              <div className="mx-auto max-w-7xl px-8 py-12">
                {menu === "perhiasan" && <JewelleryMenu onNavigate={close} />}
                {menu === "koleksi" && <CollectionsMenu onNavigate={close} />}
                {menu === "hadiah" && <GiftsMenu onNavigate={close} />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-30 hidden bg-black/20 lg:block"
          />
        )}
      </AnimatePresence>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

/* ------------------------------------------------------------------ */

function HeaderActions() {
  const { count, openCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, profile, isAdmin, signOut } = useAuth();
  const router = useRouter();
  const [accountOpen, setAccountOpen] = useState(false);

  async function handleSignOut() {
    await signOut();
    setAccountOpen(false);
    router.refresh();
  }

  return (
    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
      <div className="relative" onMouseLeave={() => setAccountOpen(false)}>
        {user ? (
          <button
            onClick={() => setAccountOpen((v) => !v)}
            onMouseEnter={() => setAccountOpen(true)}
            aria-label="Akun"
            className="flex h-10 w-10 items-center justify-center"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground text-[11px] font-semibold text-foreground">
              {(profile?.full_name || profile?.email || "U").charAt(0).toUpperCase()}
            </span>
          </button>
        ) : (
          <Link href="/login" aria-label="Masuk" className="flex h-10 w-10 items-center justify-center text-foreground">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M20 21a8 8 0 1 0-16 0" />
              <circle cx="12" cy="8" r="4.5" />
            </svg>
          </Link>
        )}
        <AnimatePresence>
          {user && accountOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="absolute right-0 top-full z-50 w-56 border hairline bg-background py-3 shadow-xl"
            >
              <p className="truncate px-5 pb-2 text-xs text-muted">
                {profile?.full_name || profile?.email || profile?.phone}
              </p>
              <MenuLink href="/profile" onClick={() => setAccountOpen(false)}>Profil Saya</MenuLink>
              <MenuLink href="/profile/orders" onClick={() => setAccountOpen(false)}>Pesanan</MenuLink>
              <MenuLink href="/wishlist" onClick={() => setAccountOpen(false)}>Wishlist</MenuLink>
              {isAdmin && (
                <>
                  <div className="my-2 border-t hairline" />
                  <MenuLink href="/admin" onClick={() => setAccountOpen(false)}>Dashboard Admin</MenuLink>
                  <MenuLink href="/admin/products" onClick={() => setAccountOpen(false)}>Kelola Produk</MenuLink>
                </>
              )}
              <div className="my-2 border-t hairline" />
              <button onClick={handleSignOut} className="block w-full px-5 py-2 text-left text-sm text-foreground hover:bg-surface">
                Keluar
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Link href="/wishlist" aria-label="Wishlist" className="relative hidden h-10 w-10 items-center justify-center text-foreground sm:flex">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M12 20.5s-7.5-4.6-10-9.3C.5 8 2 4.5 5.5 4c2.1-.3 4 .8 6.5 3.3C14.5 4.8 16.4 3.7 18.5 4c3.5.5 5 4 3.5 7.2-2.5 4.7-10 9.3-10 9.3Z" />
        </svg>
        {wishlistCount > 0 && <Badge>{wishlistCount}</Badge>}
      </Link>

      <button onClick={openCart} aria-label="Buka tas belanja" className="relative flex h-10 w-10 items-center justify-center text-foreground">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M5 8h14l-1 13H6L5 8Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
        {count > 0 && <Badge>{count}</Badge>}
      </button>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[9px] font-semibold text-background">
      {children}
    </span>
  );
}

function MenuLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link href={href} onClick={onClick} className="block px-5 py-2 text-sm text-foreground hover:bg-surface">
      {children}
    </Link>
  );
}

function IconButton({
  label,
  onClick,
  className = "",
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button onClick={onClick} aria-label={label} className={`flex h-10 w-10 items-center justify-center text-foreground ${className}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
        {children}
      </svg>
    </button>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

/* ------------------------------ Mega menus ------------------------------ */

function MenuHeading({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-5">{children}</p>;
}

function JewelleryMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_2.2fr] gap-10">
      <div>
        <MenuHeading>Kategori</MenuHeading>
        <ul className="flex flex-col gap-3">
          {CATEGORIES.map((c) => (
            <li key={c.name}>
              <Link href={`/products?category=${c.name}`} onClick={onNavigate} className="font-display text-xl text-foreground/80 hover:text-foreground">
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/products" onClick={onNavigate} className="link-underline mt-2 text-xs uppercase tracking-[0.2em] text-foreground">
              Lihat semua
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <MenuHeading>Material</MenuHeading>
        <ul className="flex flex-col gap-3 text-sm">
          {MATERIAL_LINKS.map((m) => (
            <li key={m}>
              <Link href={`/products?material=${encodeURIComponent(m)}`} onClick={onNavigate} className="text-foreground/75 hover:text-foreground">
                {m}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <MenuHeading>Sorotan</MenuHeading>
        <ul className="flex flex-col gap-3 text-sm">
          <li><Link href="/products?category=Baru" onClick={onNavigate} className="text-foreground/75 hover:text-foreground">Baru tiba</Link></li>
          <li><Link href="/products?sort=bestseller" onClick={onNavigate} className="text-foreground/75 hover:text-foreground">Terlaris</Link></li>
          <li><Link href="/products?sale=1" onClick={onNavigate} className="text-foreground/75 hover:text-foreground">Penawaran spesial</Link></li>
          <li><Link href="/bantuan#ukuran" onClick={onNavigate} className="text-foreground/75 hover:text-foreground">Panduan ukuran</Link></li>
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {CATEGORIES.slice(0, 2).map((c) => (
          <FeatureTile key={c.name} href={`/products?category=${c.name}`} image={c.image} title={c.name} caption={c.description} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

function CollectionsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-5 gap-5">
      {COLLECTIONS.map((c) => (
        <FeatureTile
          key={c.slug}
          href={`/collections/${c.slug}`}
          image={c.image}
          title={c.name}
          caption={c.meaning}
          onNavigate={onNavigate}
          tall
        />
      ))}
    </div>
  );
}

function GiftsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_1fr_2fr] gap-10">
      <div>
        <MenuHeading>Berdasarkan momen</MenuHeading>
        <ul className="flex flex-col gap-3">
          {OCCASIONS.map((o) => (
            <li key={o.slug}>
              <Link href={`/gifts?occasion=${o.slug}`} onClick={onNavigate} className="font-display text-xl text-foreground/80 hover:text-foreground">
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <MenuHeading>Berdasarkan budget</MenuHeading>
        <ul className="flex flex-col gap-3 text-sm">
          {BUDGETS.map((b) => (
            <li key={b.slug}>
              <Link href={`/gifts?budget=${b.slug}`} onClick={onNavigate} className="text-foreground/75 hover:text-foreground">
                {b.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/gifts" onClick={onNavigate} className="link-underline mt-8 inline-block text-xs uppercase tracking-[0.2em] text-foreground">
          Panduan hadiah
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-5">
        <FeatureTile href="/gifts?occasion=anniversary" image="/images/products/set-snowflake-necklace-earrings.jpeg" title="Set Hadiah" caption="Kalung & anting dalam satu kotak" onNavigate={onNavigate} />
        <FeatureTile href="/gifts?budget=under-4" image="/images/products/earrings-pave-hoop-small.jpeg" title="Di bawah Rp 4 juta" caption="Kecil, berkesan, dipakai tiap hari" onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function FeatureTile({
  href,
  image,
  title,
  caption,
  onNavigate,
  tall,
}: {
  href: string;
  image: string;
  title: string;
  caption: string;
  onNavigate: () => void;
  tall?: boolean;
}) {
  return (
    <Link href={href} onClick={onNavigate} className="group block">
      <div className={`relative overflow-hidden bg-surface ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
        <Image src={image} alt={title} fill sizes="20vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
      </div>
      <p className="mt-3 font-display text-lg text-foreground">{title}</p>
      <p className="text-xs text-muted">{caption}</p>
    </Link>
  );
}

/* ------------------------------ Mobile menu ------------------------------ */

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [section, setSection] = useState<string | null>("perhiasan");
  const { user } = useAuth();

  const sections = [
    {
      key: "perhiasan",
      label: "Perhiasan",
      links: [
        ...CATEGORIES.map((c) => ({ href: `/products?category=${c.name}`, label: c.name })),
        { href: "/products", label: "Semua perhiasan" },
      ],
    },
    {
      key: "koleksi",
      label: "Koleksi",
      links: [...COLLECTIONS.map((c) => ({ href: `/collections/${c.slug}`, label: c.name })), { href: "/collections", label: "Semua koleksi" }],
    },
    {
      key: "hadiah",
      label: "Hadiah",
      links: [...OCCASIONS.map((o) => ({ href: `/gifts?occasion=${o.slug}`, label: o.label })), { href: "/gifts", label: "Panduan hadiah" }],
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[55] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: luxuryEase }}
            className="relative flex h-full w-[88%] max-w-sm flex-col bg-background"
          >
            <div className="flex items-center justify-between border-b hairline px-6 py-5">
              <span className="font-display text-xl tracking-[0.3em]">CALDER</span>
              <button onClick={onClose} aria-label="Tutup menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <Link href="/products?category=Baru" onClick={onClose} className="block border-b hairline py-4 text-sm uppercase tracking-[0.2em]">
                Baru
              </Link>
              {sections.map((s) => (
                <div key={s.key} className="border-b hairline">
                  <button
                    onClick={() => setSection(section === s.key ? null : s.key)}
                    className="flex w-full items-center justify-between py-4 text-sm uppercase tracking-[0.2em]"
                    aria-expanded={section === s.key}
                  >
                    {s.label}
                    <span className={`transition-transform duration-300 ${section === s.key ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {section === s.key && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        {s.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={onClose} className="block py-2.5 pl-3 font-display text-lg text-foreground/80">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                        <li className="h-3" />
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              {[
                { href: "/maison", label: "Maison" },
                { href: "/stores", label: "Butik & Bengkel" },
                { href: "/bantuan", label: "Layanan Pelanggan" },
              ].map((l) => (
                <Link key={l.href} href={l.href} onClick={onClose} className="block border-b hairline py-4 text-sm uppercase tracking-[0.2em]">
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 border-t hairline px-6 py-5">
              <Link href={user ? "/profile" : "/login"} onClick={onClose} className="btn-outline !px-3 !py-3">
                {user ? "Akun" : "Masuk"}
              </Link>
              <Link href="/wishlist" onClick={onClose} className="btn-outline !px-3 !py-3">
                Wishlist
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
