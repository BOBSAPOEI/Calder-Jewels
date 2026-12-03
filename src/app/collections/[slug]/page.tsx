import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS, getCollection, productsInCollection } from "@/lib/collections";
import { getCatalog } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCollection(slug);
  return c ? { title: `Koleksi ${c.name}`, description: c.tagline } : { title: "Koleksi" };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const catalog = await getCatalog();
  const items = productsInCollection(catalog, collection.slug);
  const idx = COLLECTIONS.findIndex((c) => c.slug === collection.slug);
  const next = COLLECTIONS[(idx + 1) % COLLECTIONS.length];

  return (
    <div>
      <section className="relative flex h-[75vh] min-h-[520px] items-end overflow-hidden bg-foreground">
        <Image src={collection.image} alt={collection.name} fill priority sizes="100vw" className="object-cover opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 text-white lg:px-8 lg:pb-20">
          <nav className="mb-8 flex items-center gap-2 text-[11px] text-white/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Beranda</Link>
            <span>/</span>
            <Link href="/collections" className="hover:text-white">Koleksi</Link>
            <span>/</span>
            <span className="text-white">{collection.name}</span>
          </nav>
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">{collection.meaning}</p>
          <h1 className="mt-4 font-display text-6xl font-light sm:text-8xl">{collection.name}</h1>
          <p className="mt-4 max-w-xl font-display text-2xl italic text-white/90">{collection.tagline}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_2fr] lg:px-8 lg:py-20">
        <p className="eyebrow">Cerita di balik koleksi</p>
        <p className="font-display text-2xl font-light leading-relaxed text-foreground sm:text-3xl">{collection.story}</p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="mb-8 flex items-center justify-between border-b hairline pb-4">
          <p className="text-xs text-muted">{items.length} perhiasan</p>
          <Link href={`/products?collection=${collection.slug}`} className="link-underline text-[11px] font-semibold uppercase tracking-[0.2em]">
            Filter & urutkan
          </Link>
        </div>
        {items.length === 0 ? (
          <p className="py-20 text-center text-sm text-muted">Koleksi ini sedang disiapkan. Nantikan segera.</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        )}
      </section>

      <Link href={`/collections/${next.slug}`} className="group relative block h-[50vh] min-h-[360px] overflow-hidden bg-foreground">
        <Image src={next.image} alt={next.name} fill sizes="100vw" className="object-cover opacity-60 transition-transform duration-[1800ms] group-hover:scale-105" />
        <div className="relative flex h-full flex-col items-center justify-center text-center text-white">
          <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">Koleksi berikutnya</p>
          <p className="mt-4 font-display text-6xl font-light sm:text-7xl">{next.name}</p>
          <p className="mt-3 text-sm text-white/80">{next.tagline}</p>
        </div>
      </Link>
    </div>
  );
}
