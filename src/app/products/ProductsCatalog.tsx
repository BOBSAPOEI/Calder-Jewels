"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCatalog } from "@/lib/use-catalog";
import { ProductCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/products";
import { BUDGETS, COLLECTIONS, collectionOf, swatchFor } from "@/lib/collections";
import { luxuryEase } from "@/lib/motion";
import ProductCard from "@/components/ProductCard";
import { matchesQuery } from "@/components/SearchOverlay";

type CategoryFilter = ProductCategory | "Semua" | "Baru";

const CATEGORY_TABS: CategoryFilter[] = ["Semua", "Baru", "Cincin", "Kalung", "Gelang", "Anting"];
const MATERIALS = ["Emas 18K", "Emas Putih", "Rose Gold", "Perak Sterling"];

const SORT_OPTIONS = [
  { value: "featured", label: "Rekomendasi" },
  { value: "newest", label: "Terbaru" },
  { value: "bestseller", label: "Terlaris" },
  { value: "rating", label: "Rating tertinggi" },
  { value: "price-asc", label: "Harga terendah" },
  { value: "price-desc", label: "Harga tertinggi" },
] as const;
type SortValue = (typeof SORT_OPTIONS)[number]["value"];

const HEADERS: Record<CategoryFilter, { title: string; body: string; image: string }> = {
  Semua: {
    title: "Semua Perhiasan",
    body: "Setiap karya dikerjakan tangan di bengkel kami di Surabaya, difoto sebelum dikirim, dan dibungkus dalam kotak Calder.",
    image: "/images/products/necklace-halo-velvet.jpeg",
  },
  Baru: {
    title: "Baru Tiba",
    body: "Desain terbaru dari meja sketsa kami — diproduksi dalam jumlah terbatas setiap bulan.",
    image: "/images/products/necklace-pear-pendant-silver.jpeg",
  },
  Cincin: {
    title: "Cincin",
    body: "Dari solitaire untuk lamaran hingga band harian. Tersedia grafir personal dan tukar ukuran gratis 14 hari.",
    image: "/images/products/ring-sapphire-cushion-white.jpeg",
  },
  Kalung: {
    title: "Kalung",
    body: "Liontin, rantai berlapis, dan mutiara air tawar — dengan panjang rantai yang bisa disesuaikan.",
    image: "/images/products/necklace-feather-rose.jpeg",
  },
  Gelang: {
    title: "Gelang",
    body: "Bangle anyaman tangan hingga tennis bracelet yang berkilau di setiap gerakan.",
    image: "/images/products/bracelet-diamond-solitaire.jpeg",
  },
  Anting: {
    title: "Anting",
    body: "Stud kecil untuk setiap hari sampai hoop pavé untuk malam yang istimewa.",
    image: "/images/products/earrings-pave-hoop-large.jpeg",
  },
};

const PAGE_SIZE = 8;

export default function ProductsCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { products: catalog, loading } = useCatalog();

  const categoryParam = searchParams.get("category") as CategoryFilter | null;
  const category: CategoryFilter =
    categoryParam && CATEGORY_TABS.includes(categoryParam) ? categoryParam : "Semua";
  const query = searchParams.get("q") ?? "";
  const materials = searchParams.getAll("material");
  const collections = searchParams.getAll("collection");
  const budget = searchParams.get("budget");
  const saleOnly = searchParams.get("sale") === "1";
  const sortParam = searchParams.get("sort") as SortValue | null;
  const sort: SortValue = SORT_OPTIONS.some((o) => o.value === sortParam) ? sortParam! : "featured";

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [columns, setColumns] = useState<3 | 4>(4);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Reset pagination when the filter set changes.
  const filterKey = searchParams.toString();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- pagination resets whenever the URL filter set changes
    setVisible(PAGE_SIZE);
  }, [filterKey]);

  function update(mutator: (p: URLSearchParams) => void) {
    const next = new URLSearchParams(searchParams.toString());
    mutator(next);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function toggleMulti(key: string, value: string) {
    update((p) => {
      const values = p.getAll(key);
      p.delete(key);
      const next = values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
      next.forEach((v) => p.append(key, v));
    });
  }

  const products = useMemo(() => {
    let list = [...catalog];
    if (category === "Baru") list = list.filter((p) => p.isNew);
    else if (category !== "Semua") list = list.filter((p) => p.category === category);
    if (query) list = list.filter((p) => matchesQuery(p, query));
    if (materials.length) list = list.filter((p) => materials.some((m) => p.materials.includes(m)));
    if (collections.length) list = list.filter((p) => collections.includes(collectionOf(p)?.slug ?? ""));
    if (saleOnly) list = list.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
    const b = BUDGETS.find((x) => x.slug === budget);
    if (b) list = list.filter((p) => p.price >= b.min && p.price < b.max);

    switch (sort) {
      case "price-asc":
        list.sort((a, b2) => a.price - b2.price);
        break;
      case "price-desc":
        list.sort((a, b2) => b2.price - a.price);
        break;
      case "newest":
        list.sort((a, b2) => Number(b2.isNew) - Number(a.isNew));
        break;
      case "bestseller":
        list.sort((a, b2) => b2.reviewCount - a.reviewCount);
        break;
      case "rating":
        list.sort((a, b2) => b2.rating - a.rating);
        break;
      default:
        list.sort((a, b2) => Number(b2.isFeatured) - Number(a.isFeatured));
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- arrays are derived from searchParams; filterKey captures them
  }, [catalog, category, query, filterKey, sort]);

  const activeChips = [
    ...materials.map((m) => ({ label: m, remove: () => toggleMulti("material", m) })),
    ...collections.map((c) => ({
      label: COLLECTIONS.find((x) => x.slug === c)?.name ?? c,
      remove: () => toggleMulti("collection", c),
    })),
    ...(budget
      ? [{ label: BUDGETS.find((b) => b.slug === budget)?.label ?? budget, remove: () => update((p) => p.delete("budget")) }]
      : []),
    ...(saleOnly ? [{ label: "Penawaran", remove: () => update((p) => p.delete("sale")) }] : []),
    ...(query ? [{ label: `“${query}”`, remove: () => update((p) => p.delete("q")) }] : []),
  ];

  const header = HEADERS[category];
  const shown = products.slice(0, visible);

  const filterPanel = (
    <FilterPanel
      materials={materials}
      collections={collections}
      budget={budget}
      saleOnly={saleOnly}
      onToggleMaterial={(m) => toggleMulti("material", m)}
      onToggleCollection={(c) => toggleMulti("collection", c)}
      onBudget={(b) => update((p) => (p.get("budget") === b ? p.delete("budget") : p.set("budget", b)))}
      onSale={() => update((p) => (saleOnly ? p.delete("sale") : p.set("sale", "1")))}
    />
  );

  return (
    <div>
      {/* Category hero */}
      <section className="relative overflow-hidden bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-[1.2fr_1fr] lg:px-8 lg:py-0">
          <div className="lg:py-16">
            <nav className="mb-6 flex items-center gap-2 text-[11px] text-muted" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-foreground">Beranda</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-foreground">Perhiasan</Link>
              {category !== "Semua" && (
                <>
                  <span>/</span>
                  <span className="text-foreground">{header.title}</span>
                </>
              )}
            </nav>
            <AnimatePresence mode="wait">
              <motion.div
                key={query ? `q-${query}` : category}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: luxuryEase }}
              >
                <h1 className="font-display text-5xl font-light text-foreground sm:text-6xl">
                  {query ? `Hasil “${query}”` : header.title}
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{header.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative hidden aspect-[16/10] lg:block">
            <AnimatePresence initial={false}>
              <motion.div
                key={category}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
              >
                <Image src={header.image} alt="" fill priority sizes="45vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Category pills */}
      <div className="border-b hairline">
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-8 overflow-x-auto px-6 lg:justify-center lg:px-8">
          {CATEGORY_TABS.map((c) => {
            const href = c === "Semua" ? "/products" : `/products?category=${c}`;
            const active = category === c;
            const image = CATEGORIES.find((x) => x.name === c)?.image;
            return (
              <Link
                key={c}
                href={href}
                scroll={false}
                className={`relative flex shrink-0 items-center gap-2.5 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                  active ? "text-foreground" : "text-foreground/45 hover:text-foreground"
                }`}
              >
                {image && (
                  <span className="relative hidden h-7 w-7 overflow-hidden rounded-full bg-surface sm:block">
                    <Image src={image} alt="" fill sizes="28px" className="object-cover" />
                  </span>
                )}
                {c}
                {active && <motion.span layoutId="cat-underline" className="absolute inset-x-0 bottom-0 h-px bg-foreground" />}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        {/* Toolbar */}
        <div className="sticky top-14 z-20 -mx-6 flex items-center justify-between gap-4 border-b hairline bg-background/95 px-6 py-4 backdrop-blur lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
          <div className="flex items-center gap-5">
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground lg:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="10" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
              Filter {activeChips.length > 0 && `(${activeChips.length})`}
            </button>
            <p className="text-xs text-muted">
              {loading ? "Memuat…" : `${products.length} perhiasan`}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs text-muted">
              <span className="hidden sm:inline">Urutkan</span>
              <select
                value={sort}
                onChange={(e) => update((p) => (e.target.value === "featured" ? p.delete("sort") : p.set("sort", e.target.value)))}
                className="cursor-pointer border-b border-foreground/30 bg-transparent py-1 pr-1 text-xs text-foreground outline-none"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="hidden items-center gap-1 lg:flex">
              {([3, 4] as const).map((n) => (
                <button
                  key={n}
                  onClick={() => setColumns(n)}
                  aria-label={`${n} kolom`}
                  className={`flex h-8 w-8 items-center justify-center ${columns === n ? "text-foreground" : "text-foreground/30"}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    {Array.from({ length: n }).map((_, i) => (
                      <rect key={i} x={2 + i * (20 / n)} y="4" width={20 / n - 2} height="16" />
                    ))}
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                onClick={chip.remove}
                className="flex items-center gap-2 bg-surface px-3 py-1.5 text-xs text-foreground hover:bg-surface-deep"
              >
                {chip.label}
                <span aria-hidden>×</span>
              </button>
            ))}
            <button
              onClick={() =>
                update((p) => ["material", "collection", "budget", "sale", "q"].forEach((k) => p.delete(k)))
              }
              className="link-underline ml-2 text-[11px] uppercase tracking-[0.18em] text-muted hover:text-foreground"
            >
              Hapus semua
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-36">{filterPanel}</div>
          </aside>

          <div>
            {products.length === 0 && !loading ? (
              <div className="flex flex-col items-center py-24 text-center">
                <p className="font-display text-3xl text-foreground">Tidak ada yang cocok</p>
                <p className="mt-3 max-w-sm text-sm text-muted">
                  Coba kurangi filter, atau chat penasihat kami — banyak desain bisa dibuat sesuai pesanan.
                </p>
                <Link href="/products" className="btn-outline mt-8">
                  Lihat semua perhiasan
                </Link>
              </div>
            ) : (
              <>
                <div
                  className={`grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 ${
                    columns === 4 ? "md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4" : "md:grid-cols-3"
                  }`}
                >
                  {shown.map((product, i) => (
                    <ProductCard key={product.id} product={product} priority={i < 3} />
                  ))}
                </div>

                {/* Editorial insert like maison catalogues */}
                {products.length > 6 && visible <= PAGE_SIZE && category === "Semua" && !query && (
                  <Link
                    href="/collections"
                    className="group relative mt-14 flex aspect-[21/8] items-center overflow-hidden bg-foreground"
                  >
                    <Image
                      src="/images/products/necklace-halo-velvet.jpeg"
                      alt=""
                      fill
                      sizes="70vw"
                      className="object-cover opacity-70 transition-transform duration-[1600ms] group-hover:scale-105"
                    />
                    <div className="relative px-8 text-white sm:px-14">
                      <p className="text-[10px] uppercase tracking-[0.35em] text-white/75">Koleksi bermakna</p>
                      <p className="mt-2 font-display text-3xl font-light sm:text-4xl">Temukan cerita di balik setiap karya</p>
                      <span className="link-underline mt-4 inline-block text-[11px] font-semibold uppercase tracking-[0.22em]">
                        Jelajahi koleksi
                      </span>
                    </div>
                  </Link>
                )}

                {visible < products.length && (
                  <div className="mt-16 flex flex-col items-center gap-4">
                    <p className="text-xs text-muted">
                      Menampilkan {shown.length} dari {products.length}
                    </p>
                    <div className="h-px w-48 bg-foreground/10">
                      <div className="h-px bg-foreground" style={{ width: `${(shown.length / products.length) * 100}%` }} />
                    </div>
                    <button onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-outline mt-2">
                      Muat lebih banyak
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: luxuryEase }}
              className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col bg-background"
            >
              <div className="flex items-center justify-between border-b hairline px-6 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em]">Filter</p>
                <button onClick={() => setFiltersOpen(false)} aria-label="Tutup filter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6">{filterPanel}</div>
              <div className="border-t hairline px-6 py-4">
                <button onClick={() => setFiltersOpen(false)} className="btn-primary w-full">
                  Tampilkan {products.length} perhiasan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterPanel({
  materials,
  collections,
  budget,
  saleOnly,
  onToggleMaterial,
  onToggleCollection,
  onBudget,
  onSale,
}: {
  materials: string[];
  collections: string[];
  budget: string | null;
  saleOnly: boolean;
  onToggleMaterial: (m: string) => void;
  onToggleCollection: (c: string) => void;
  onBudget: (b: string) => void;
  onSale: () => void;
}) {
  return (
    <div className="flex flex-col gap-9">
      <FilterGroup title="Material">
        {MATERIALS.map((m) => (
          <label key={m} className="flex cursor-pointer items-center gap-3 text-sm text-foreground/80 hover:text-foreground">
            <input type="checkbox" checked={materials.includes(m)} onChange={() => onToggleMaterial(m)} className="sr-only" />
            <span
              className={`h-5 w-5 rounded-full ring-offset-2 ${materials.includes(m) ? "ring-1 ring-foreground" : ""}`}
              style={{ background: swatchFor(m) }}
            />
            {m}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Koleksi">
        {COLLECTIONS.map((c) => (
          <Check key={c.slug} checked={collections.includes(c.slug)} onChange={() => onToggleCollection(c.slug)} label={c.name} />
        ))}
      </FilterGroup>

      <FilterGroup title="Harga">
        {BUDGETS.map((b) => (
          <Check key={b.slug} checked={budget === b.slug} onChange={() => onBudget(b.slug)} label={b.label} radio />
        ))}
      </FilterGroup>

      <FilterGroup title="Lainnya">
        <Check checked={saleOnly} onChange={onSale} label="Penawaran spesial" />
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 border-b hairline pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">{title}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function Check({ checked, onChange, label, radio }: { checked: boolean; onChange: () => void; label: string; radio?: boolean }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground/80 hover:text-foreground">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span
        className={`flex h-4 w-4 items-center justify-center border ${radio ? "rounded-full" : ""} ${
          checked ? "border-foreground bg-foreground" : "border-foreground/30"
        }`}
      >
        {checked && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
            <path d="m5 12 5 5 9-10" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}
