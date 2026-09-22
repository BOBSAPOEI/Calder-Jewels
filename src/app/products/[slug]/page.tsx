import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/catalog";
import { PRODUCTS } from "@/lib/products";
import ProductDetail from "./ProductDetail";
import ProductCard from "@/components/ProductCard";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.find((p) => p.slug === slug);
  return { title: product ? `${product.name} — Calder Jewels` : "Produk" };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = await getCatalog();
  const product = catalog.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = catalog
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-2xl text-foreground">
            Produk Terkait
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
