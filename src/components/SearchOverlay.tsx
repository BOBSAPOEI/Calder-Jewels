"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCatalog } from "@/lib/use-catalog";
import { formatIDR } from "@/lib/products";
import { COLLECTIONS, POPULAR_SEARCHES, collectionOf } from "@/lib/collections";
import { luxuryEase } from "@/lib/motion";
import { Product } from "@/lib/types";

export function matchesQuery(product: Product, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    product.name,
    product.category,
    product.description,
    collectionOf(product)?.name ?? "",
    ...product.materials,
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((term) => haystack.includes(term) || synonym(term, haystack));
}

const SYNONYMS: Record<string, string[]> = {
  ring: ["cincin"],
  necklace: ["kalung"],
  bracelet: ["gelang"],
  earring: ["anting"],
  earrings: ["anting"],
  lamaran: ["solitaire", "halo", "eternal"],
  emas: ["gold", "emas"],
  gold: ["emas"],
  perak: ["sterling", "silver"],
  mutiara: ["pearl"],
};

function synonym(term: string, haystack: string) {
  return (SYNONYMS[term] ?? []).some((s) => haystack.includes(s));
}

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { products } = useCatalog();

  const results = useMemo(
    () => (query.trim() ? products.filter((p) => matchesQuery(p, query)).slice(0, 6) : []),
    [products, query]
  );
  const suggestions = useMemo(
    () => products.filter((p) => p.isFeatured).slice(0, 4),
    [products]
  );

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  function submit(q: string) {
    if (!q.trim()) return;
    onClose();
    router.push(`/products?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.6, ease: luxuryEase }}
            className="relative max-h-[92vh] overflow-y-auto bg-background"
            role="dialog"
            aria-label="Cari perhiasan"
          >
            <div className="mx-auto max-w-6xl px-6 pb-14 pt-8 lg:px-8">
              <div className="flex items-center justify-between">
                <p className="eyebrow">Cari di Calder</p>
                <button
                  onClick={onClose}
                  aria-label="Tutup pencarian"
                  className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-foreground/70 hover:text-foreground"
                >
                  Tutup
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit(query);
                }}
                className="mt-6 flex items-center gap-4 border-b border-foreground pb-4"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cincin, kalung emas, mutiara…"
                  className="w-full bg-transparent font-display text-3xl text-foreground outline-none placeholder:text-foreground/25 sm:text-4xl"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-muted hover:text-foreground"
                  >
                    Hapus
                  </button>
                )}
              </form>

              {!query.trim() ? (
                <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_2fr]">
                  <div>
                    <p className="eyebrow">Pencarian populer</p>
                    <ul className="mt-5 flex flex-col gap-3">
                      {POPULAR_SEARCHES.map((s) => (
                        <li key={s}>
                          <button
                            onClick={() => submit(s)}
                            className="group flex items-center gap-3 text-sm text-foreground/80 hover:text-foreground"
                          >
                            <span className="text-muted transition-transform group-hover:translate-x-1">→</span>
                            {s}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <p className="eyebrow mt-10">Koleksi</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {COLLECTIONS.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/collections/${c.slug}`}
                          onClick={onClose}
                          className="border hairline px-4 py-2 text-xs text-foreground/80 transition-colors hover:border-foreground hover:text-foreground"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="eyebrow">Mungkin kamu suka</p>
                    <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
                      {suggestions.map((p) => (
                        <ResultCard key={p.id} product={p} onClose={onClose} />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-10">
                  <div className="flex items-baseline justify-between">
                    <p className="eyebrow">
                      {results.length > 0 ? `Hasil untuk “${query}”` : `Tidak ada hasil untuk “${query}”`}
                    </p>
                    {results.length > 0 && (
                      <button
                        onClick={() => submit(query)}
                        className="link-underline text-xs uppercase tracking-[0.2em] text-foreground"
                      >
                        Lihat semua hasil
                      </button>
                    )}
                  </div>
                  {results.length > 0 ? (
                    <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
                      {results.map((p) => (
                        <ResultCard key={p.id} product={p} onClose={onClose} />
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 max-w-md text-sm text-muted">
                      Coba kata lain seperti “cincin”, “emas”, atau nama koleksi. Atau chat kami — banyak
                      desain bisa dibuat sesuai pesanan.
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ResultCard({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <Link href={`/products/${product.slug}`} onClick={onClose} className="group block">
      <div className="relative aspect-square overflow-hidden bg-surface">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 15vw, 45vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      </div>
      <p className="mt-3 text-sm text-foreground">{product.name}</p>
      <p className="mt-0.5 text-xs text-muted">{formatIDR(product.price)}</p>
    </Link>
  );
}
