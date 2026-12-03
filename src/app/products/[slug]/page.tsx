import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/catalog";
import { PRODUCTS } from "@/lib/products";
import { collectionOf } from "@/lib/collections";
import ProductDetail from "./ProductDetail";
import ProductReviews from "./ProductReviews";
import ProductCard from "@/components/ProductCard";
import RecentlyViewed from "@/components/RecentlyViewed";
import ServicesStrip from "@/components/home/ServicesStrip";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.find((p) => p.slug === slug);
  if (!product) return { title: "Produk" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.images[0]] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.find((p) => p.slug === slug);
  if (!product) notFound();

  const collection = collectionOf(product);

  // "Complete the look": same collection first, then other categories.
  const completeTheLook = [
    ...catalog.filter((p) => p.id !== product.id && collection && collectionOf(p)?.slug === collection.slug),
    ...catalog.filter((p) => p.id !== product.id && p.category !== product.category).sort((a, b) => b.reviewCount - a.reviewCount),
  ]
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, 4);

  const related = catalog.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    brand: { "@type": "Brand", name: "Calder Jewels" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount },
    offers: { "@type": "Offer", priceCurrency: "IDR", price: product.price, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
        <ProductDetail product={product} />
      </div>

      <div className="mt-16">
        <ServicesStrip />
      </div>

      {completeTheLook.length > 0 && (
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 text-center">
              <p className="eyebrow">Padu padan</p>
              <h2 className="mt-3 font-display text-4xl font-light text-foreground sm:text-5xl">Lengkapi tampilanmu</h2>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {completeTheLook.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {collection && (
        <section className="relative overflow-hidden bg-foreground text-white">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <Image src={collection.image} alt={collection.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center px-6 py-16 lg:px-16 lg:py-24">
              <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">Koleksi {collection.name}</p>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight sm:text-5xl">{collection.tagline}</h2>
              <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-white/50">{collection.meaning}</p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70">{collection.story}</p>
              <Link href={`/collections/${collection.slug}`} className="btn-light mt-10 self-start">
                Jelajahi {collection.name}
              </Link>
            </div>
          </div>
        </section>
      )}

      <ProductReviews product={product} />

      {related.length > 0 && (
        <section className="border-t hairline py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="eyebrow">{product.category}</p>
                <h2 className="mt-2 font-display text-3xl font-light text-foreground sm:text-4xl">Kamu mungkin juga suka</h2>
              </div>
              <Link href={`/products?category=${product.category}`} className="link-underline text-[11px] font-semibold uppercase tracking-[0.2em]">
                Lihat semua
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <RecentlyViewed excludeSlug={product.slug} />
    </>
  );
}
