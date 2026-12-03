"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCatalog } from "@/lib/use-catalog";
import { BUDGETS, OCCASIONS, productsForOccasion } from "@/lib/collections";
import { luxuryEase } from "@/lib/motion";
import ProductCard from "@/components/ProductCard";

const RECIPIENTS = [
  { slug: "dia", label: "Untuk Dia", categories: ["Cincin", "Kalung", "Anting", "Gelang"] },
  { slug: "ibu", label: "Untuk Ibu", categories: ["Kalung", "Gelang"] },
  { slug: "sahabat", label: "Untuk Sahabat", categories: ["Anting", "Gelang"] },
] as const;

export default function GiftGuide() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { products } = useCatalog();

  const occasionSlug = params.get("occasion");
  const budgetSlug = params.get("budget");
  const recipientSlug = params.get("for");
  const occasion = OCCASIONS.find((o) => o.slug === occasionSlug);
  const budget = BUDGETS.find((b) => b.slug === budgetSlug);
  const recipient = RECIPIENTS.find((r) => r.slug === recipientSlug);

  function set(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const results = useMemo(() => {
    let list = occasion ? productsForOccasion(products, occasion) : [...products];
    if (budget) list = list.filter((p) => p.price >= budget.min && p.price < budget.max);
    if (recipient) list = list.filter((p) => (recipient.categories as readonly string[]).includes(p.category));
    return list.sort((a, b) => b.reviewCount - a.reviewCount);
  }, [products, occasion, budget, recipient]);

  return (
    <div>
      <section className="relative flex h-[60vh] min-h-[440px] items-center overflow-hidden bg-foreground">
        <Image
          src="/images/products/set-snowflake-necklace-earrings.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 text-white lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/75">Panduan Hadiah</p>
          <h1 className="mt-4 max-w-xl font-display text-5xl font-light leading-[1.05] sm:text-7xl">
            Hadiah yang <em className="italic">dikenang</em>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
            Setiap hadiah dikemas dalam kotak Calder, dilengkapi kartu ucapan tulisan tangan dan tanpa label harga.
          </p>
        </div>
      </section>

      {/* Finder */}
      <section className="border-b hairline bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <FinderGroup title="1 · Momen">
              {OCCASIONS.map((o) => (
                <Pill key={o.slug} active={occasion?.slug === o.slug} onClick={() => set("occasion", o.slug)}>
                  {o.label}
                </Pill>
              ))}
            </FinderGroup>
            <FinderGroup title="2 · Untuk siapa">
              {RECIPIENTS.map((r) => (
                <Pill key={r.slug} active={recipient?.slug === r.slug} onClick={() => set("for", r.slug)}>
                  {r.label}
                </Pill>
              ))}
            </FinderGroup>
            <FinderGroup title="3 · Budget">
              {BUDGETS.map((b) => (
                <Pill key={b.slug} active={budget?.slug === b.slug} onClick={() => set("budget", b.slug)}>
                  {b.label}
                </Pill>
              ))}
            </FinderGroup>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <AnimatePresence mode="wait">
              <motion.h2
                key={`${occasion?.slug}-${budget?.slug}-${recipient?.slug}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: luxuryEase }}
                className="font-display text-4xl font-light text-foreground"
              >
                {occasion ? occasion.label : "Semua hadiah"}
              </motion.h2>
            </AnimatePresence>
            <p className="mt-2 text-sm text-muted">
              {occasion?.description ?? "Pilihan hadiah terpopuler dari pelanggan kami."} · {results.length} perhiasan
            </p>
          </div>
          {(occasion || budget || recipient) && (
            <button
              onClick={() => router.replace(pathname, { scroll: false })}
              className="link-underline self-start text-[11px] uppercase tracking-[0.18em] text-muted hover:text-foreground"
            >
              Reset pilihan
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl">Belum ada hadiah dengan kombinasi ini</p>
            <p className="mt-2 text-sm text-muted">Coba ubah budget atau momen.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Gift services */}
      <section className="bg-foreground py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-3 lg:px-8">
          {[
            { t: "Kotak Hadiah Calder", b: "Kotak beludru dengan pita satin, gratis untuk setiap pesanan." },
            { t: "Kartu Ucapan Tulisan Tangan", b: "Tulis pesanmu saat checkout, kami tuliskan dengan tinta di kartu linen." },
            { t: "Kirim Langsung ke Penerima", b: "Tanpa invoice atau label harga di dalam paket. Bisa dijadwalkan tanggalnya." },
          ].map((s) => (
            <div key={s.t} className="border-t border-white/20 pt-6">
              <p className="font-display text-2xl">{s.t}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{s.b}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Link href="/products" className="btn-light">
            Belanja semua perhiasan
          </Link>
        </div>
      </section>
    </div>
  );
}

function FinderGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`border px-4 py-2.5 text-xs transition-colors ${
        active ? "border-foreground bg-foreground text-background" : "border-foreground/15 bg-background text-foreground hover:border-foreground"
      }`}
    >
      {children}
    </button>
  );
}
