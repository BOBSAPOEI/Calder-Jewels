import { Product, ProductCategory } from "./types";

/**
 * Meaning-led collections (the way maisons group pieces by story rather
 * than by category). Products are matched by slug first, then by keywords
 * in the product name so that products added later from the admin panel
 * still land in a sensible collection.
 */
export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  meaning: string;
  story: string;
  image: string;
  accent: string;
  slugs: string[];
  keywords: string[];
};

export const COLLECTIONS: Collection[] = [
  {
    slug: "eternal",
    name: "Eternal",
    tagline: "Untuk janji yang tidak punya tanggal kedaluwarsa",
    meaning: "Komitmen · Cinta · Awal baru",
    story:
      "Eternal lahir dari pesanan cincin lamaran pertama kami di 2019. Batu utama dipasang tinggi di atas cakar supaya cahaya masuk dari segala sisi — sederhana, tapi tidak pernah membosankan untuk dilihat setiap pagi.",
    image: "/images/products/ring-solitaire-vertical.jpeg",
    accent: "#c9b38a",
    slugs: ["eternal-solitaire-ring", "aurora-wedding-band", "vintage-halo-ring"],
    keywords: ["solitaire", "wedding", "band", "eternal", "halo ring"],
  },
  {
    slug: "cascade",
    name: "Cascade",
    tagline: "Gerak yang jatuh lembut, seperti air di batu",
    meaning: "Kelembutan · Keanggunan · Mengalir",
    story:
      "Rangkaian berlapis yang bergerak bersama tubuhmu. Setiap tingkat diberi jarak beberapa milimeter agar kilau tidak saling menutupi — dirancang untuk dilihat dari dekat maupun dari seberang ruangan.",
    image: "/images/products/necklace-pear-pendant-gold.jpeg",
    accent: "#b89466",
    slugs: ["golden-cascade-necklace", "cascade-drop-earrings"],
    keywords: ["cascade", "drop", "layer"],
  },
  {
    slug: "lumiere",
    name: "Lumière",
    tagline: "Kilau kecil untuk dipakai setiap hari",
    meaning: "Kesederhanaan · Percaya diri · Keseharian",
    story:
      "Perhiasan yang tidak perlu dilepas. Ringan, rata di kulit, tidak nyangkut di rajutan — Lumière dibuat untuk perjalanan pagi, rapat panjang, dan makan malam yang tidak direncanakan.",
    image: "/images/products/earrings-stud-ceramic.jpeg",
    accent: "#d8c7b0",
    slugs: ["minimalist-bar-necklace", "classic-stud-earrings", "infinity-chain-bracelet"],
    keywords: ["bar", "stud", "infinity", "minimal", "chain"],
  },
  {
    slug: "heritage",
    name: "Heritage",
    tagline: "Tekstur tangan, cerita dari bengkel",
    meaning: "Warisan · Ketekunan · Keaslian",
    story:
      "Anyaman dan mutiara yang dikerjakan manual, sehingga tidak ada dua yang benar-benar sama. Heritage adalah penghormatan untuk tangan para pengrajin — dan untuk perhiasan yang kelak diwariskan.",
    image: "/images/products/necklace-halo-velvet.jpeg",
    accent: "#9f7f57",
    slugs: ["woven-gold-bangle", "pearl-whisper-necklace"],
    keywords: ["woven", "pearl", "vintage", "heritage", "anyam"],
  },
  {
    slug: "brilliance",
    name: "Brilliance",
    tagline: "Untuk malam yang ingin diingat",
    meaning: "Perayaan · Keberanian · Pesona",
    story:
      "Barisan batu yang menyala di bawah lampu. Brilliance adalah koleksi pernyataan kami — dipasang rapat, dipoles berulang, dibuat untuk momen yang layak dirayakan.",
    image: "/images/products/bracelet-diamond-solitaire.jpeg",
    accent: "#8d8a86",
    slugs: ["diamond-tennis-bracelet", "statement-hoop-earrings"],
    keywords: ["tennis", "statement", "hoop", "diamond", "pave"],
  },
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function collectionOf(product: Product): Collection | undefined {
  const bySlug = COLLECTIONS.find((c) => c.slugs.includes(product.slug));
  if (bySlug) return bySlug;
  const name = product.name.toLowerCase();
  return COLLECTIONS.find((c) => c.keywords.some((k) => name.includes(k)));
}

export function productsInCollection(products: Product[], slug: string) {
  return products.filter((p) => collectionOf(p)?.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Gifting                                                             */
/* ------------------------------------------------------------------ */

export const BUDGETS = [
  { slug: "under-4", label: "Di bawah Rp 4 juta", min: 0, max: 4_000_000 },
  { slug: "4-8", label: "Rp 4 – 8 juta", min: 4_000_000, max: 8_000_000 },
  { slug: "above-8", label: "Di atas Rp 8 juta", min: 8_000_000, max: Infinity },
] as const;

export type Occasion = {
  slug: string;
  label: string;
  description: string;
  image: string;
  categories?: ProductCategory[];
  collections?: string[];
};

export const OCCASIONS: Occasion[] = [
  {
    slug: "lamaran",
    label: "Lamaran & Pernikahan",
    description: "Cincin yang dipilih sekali, dipakai seumur hidup.",
    image: "/images/products/ring-sapphire-cushion-white.jpeg",
    collections: ["eternal"],
  },
  {
    slug: "anniversary",
    label: "Anniversary",
    description: "Untuk merayakan tahun-tahun yang sudah dilewati bersama.",
    image: "/images/products/necklace-feather-rose.jpeg",
    collections: ["cascade", "heritage"],
  },
  {
    slug: "ulang-tahun",
    label: "Ulang Tahun",
    description: "Kado kecil yang akan dipakai setiap hari.",
    image: "/images/products/earrings-pave-hoop-small.jpeg",
    collections: ["lumiere"],
  },
  {
    slug: "untuk-diri-sendiri",
    label: "Untuk Diri Sendiri",
    description: "Karena kamu tidak perlu menunggu orang lain.",
    image: "/images/products/bracelet-diamond-solitaire.jpeg",
    collections: ["brilliance", "lumiere"],
  },
];

export function productsForOccasion(products: Product[], occasion: Occasion) {
  return products.filter((p) => {
    const col = collectionOf(p)?.slug;
    return (
      (occasion.collections && col && occasion.collections.includes(col)) ||
      (occasion.categories && occasion.categories.includes(p.category))
    );
  });
}

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

export const MATERIAL_SWATCH: Record<string, string> = {
  "Emas 18K": "linear-gradient(135deg,#f3dc9f,#c9a24f 55%,#9c7a32)",
  "Emas Putih": "linear-gradient(135deg,#ffffff,#d9d9d6 55%,#a9a9a5)",
  "Rose Gold": "linear-gradient(135deg,#f6cfc0,#d59a86 55%,#a96c5b)",
  "Perak Sterling": "linear-gradient(135deg,#f4f4f4,#c4c6c8 55%,#8e9195)",
};

export function swatchFor(material: string) {
  return MATERIAL_SWATCH[material] ?? "linear-gradient(135deg,#eee,#bbb)";
}

export const ENGRAVING_FEE = 150_000;
export const ENGRAVING_MAX = 12;

export const POPULAR_SEARCHES = [
  "Cincin lamaran",
  "Kalung emas",
  "Anting hoop",
  "Gelang tennis",
  "Mutiara",
];
