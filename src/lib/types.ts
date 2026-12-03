export type ProductCategory = "Cincin" | "Kalung" | "Gelang" | "Anting";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  description: string;
  materials: string[];
  sizes: string[];
  images: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  material: string;
  quantity: number;
  /** Optional engraving text (max 12 chars). Adds ENGRAVING_FEE to price. */
  engraving?: string;
};
