"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useWishlist } from "@/lib/wishlist-context";

const NAV_ITEMS = [
  { href: "/profile", label: "Profil Saya" },
  { href: "/profile/orders", label: "Pesanan Saya" },
];

export default function AccountShell({ children }: { children: React.ReactNode }) {
  const { user, profile, loading, isAdmin } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const pathname = usePathname();
  const router = useRouter();

  const notConfigured =
    !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  useEffect(() => {
    if (!notConfigured && !loading && !user) {
      router.replace(`/login?next=${pathname}`);
    }
  }, [notConfigured, loading, user, pathname, router]);

  if (notConfigured) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl text-foreground">
          Belum Dikonfigurasi
        </h1>
        <p className="mt-3 text-sm text-muted">
          Supabase belum disambungkan, jadi halaman akun belum bisa dipakai.
        </p>
      </div>
    );
  }

  if (loading || !user) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-24 text-center text-sm text-muted">
        Memuat...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
        <aside className="lg:w-56 lg:shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-sm font-semibold text-foreground">
              {(profile?.full_name || profile?.email || "U").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {profile?.full_name || "Tanpa nama"}
              </p>
              <p className="truncate text-xs text-muted">
                {profile?.email || profile?.phone}
              </p>
            </div>
          </div>

          <nav className="mt-8 flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "text-foreground/70 hover:bg-surface"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/wishlist"
              className="flex items-center justify-between whitespace-nowrap px-3 py-2 text-sm text-foreground/70 transition-colors hover:bg-surface"
            >
              Wishlist Saya
              {wishlistCount > 0 && (
                <span className="ml-2 text-xs text-muted">{wishlistCount}</span>
              )}
            </Link>
            {isAdmin && (
              <>
                <div className="my-2 hidden border-t hairline lg:block" />
                <Link
                  href="/admin"
                  className="whitespace-nowrap px-3 py-2 text-sm text-gold-soft transition-colors hover:bg-surface"
                >
                  Dashboard Admin
                </Link>
                <Link
                  href="/admin/products"
                  className="whitespace-nowrap px-3 py-2 text-sm text-gold-soft transition-colors hover:bg-surface"
                >
                  Kelola Produk
                </Link>
              </>
            )}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
