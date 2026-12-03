import Image from "next/image";
import Link from "next/link";
import { COLLECTIONS, productsInCollection } from "@/lib/collections";
import { getCatalog } from "@/lib/catalog";

export const metadata = {
  title: "Koleksi",
  description: "Koleksi perhiasan Calder yang dikelompokkan berdasarkan makna: Eternal, Cascade, Lumière, Heritage, dan Brilliance.",
};

export default async function CollectionsPage() {
  const catalog = await getCatalog();

  return (
    <div>
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-16 text-center lg:pt-24">
        <p className="eyebrow">Koleksi Calder</p>
        <h1 className="mt-4 font-display text-5xl font-light leading-tight text-foreground sm:text-7xl">
          Perhiasan dengan <em className="italic">makna</em>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted">
          Setiap koleksi lahir dari satu cerita — janji, perayaan, keseharian, atau warisan. Pilih yang paling dekat
          dengan momen yang ingin kamu kenang.
        </p>
      </section>

      <div className="flex flex-col">
        {COLLECTIONS.map((c, i) => {
          const items = productsInCollection(catalog, c.slug);
          const reverse = i % 2 === 1;
          return (
            <section key={c.slug} className={`grid lg:grid-cols-2 ${i % 2 === 1 ? "bg-surface" : ""}`}>
              <Link
                href={`/collections/${c.slug}`}
                className={`group relative block aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[640px] ${reverse ? "lg:order-2" : ""}`}
              >
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-col justify-center px-6 py-16 lg:px-20">
                <p className="text-[11px] tracking-[0.3em] text-muted">0{i + 1} / 0{COLLECTIONS.length}</p>
                <h2 className="mt-4 font-display text-6xl font-light text-foreground">{c.name}</h2>
                <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-gold-soft">{c.meaning}</p>
                <p className="mt-6 font-display text-2xl italic leading-snug text-foreground/85">{c.tagline}</p>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{c.story}</p>

                {items.length > 0 && (
                  <div className="mt-8 flex gap-3">
                    {items.slice(0, 3).map((p) => (
                      <Link key={p.id} href={`/products/${p.slug}`} className="group relative h-20 w-20 overflow-hidden bg-background" title={p.name}>
                        <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </Link>
                    ))}
                  </div>
                )}

                <Link href={`/collections/${c.slug}`} className="btn-outline mt-10 self-start">
                  Jelajahi {c.name} ({items.length})
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
