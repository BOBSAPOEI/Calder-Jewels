import { Product, ProductCategory } from "./types";

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  compare_at_price: number | null;
  description: string;
  materials: string[] | null;
  sizes: string[] | null;
  images: string[] | null;
  is_new: boolean | null;
  is_featured: boolean | null;
  rating: number | null;
  review_count: number | null;
};

export function mapDbProductRow(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as ProductCategory,
    price: row.price,
    compareAtPrice: row.compare_at_price ?? undefined,
    description: row.description,
    materials: row.materials ?? [],
    sizes: row.sizes ?? [],
    images: row.images ?? [],
    isNew: row.is_new ?? false,
    isFeatured: row.is_featured ?? false,
    rating: row.rating ?? 5,
    reviewCount: row.review_count ?? 0,
  };
}
