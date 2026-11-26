import { Product, ProductCategory } from "./types";
import { unsplash } from "./unsplash";

function product(file: string) {
  return `/images/products/${file}`;
}

const IMG = {
  heroHand: unsplash("1515562141207-7a88fb7ce338", 1600),
  ringSolitaire: product("ring-solitaire-vertical.jpeg"),
  ringSapphireWhite: product("ring-sapphire-cushion-white.jpeg"),
  ringBlueBlack: product("ring-blue-cushion-black.jpeg"),
  necklacePearGold: product("necklace-pear-pendant-gold.jpeg"),
  necklaceHaloVelvet: product("necklace-halo-velvet.jpeg"),
  necklaceLayeredSilver: product("necklace-layered-silver.jpeg"),
  necklacePearSilver: product("necklace-pear-pendant-silver.jpeg"),
  necklaceFeatherRose: product("necklace-feather-rose.jpeg"),
  braceletDiamond: product("bracelet-diamond-solitaire.jpeg"),
  braceletTurquoise: product("bracelet-turquoise-beaded.jpeg"),
  earringDropPear: product("earrings-drop-pear.jpeg"),
  earringTwistedHoop: product("earrings-twisted-hoop-drop.jpeg"),
  earringStudCeramic: product("earrings-stud-ceramic.jpeg"),
  earringPaveHoopLarge: product("earrings-pave-hoop-large.jpeg"),
  earringPaveHoopSmall: product("earrings-pave-hoop-small.jpeg"),
};

export const HERO_IMAGE = IMG.heroHand;

export const CATEGORIES: { name: ProductCategory; image: string; description: string }[] = [
  { name: "Cincin", image: IMG.ringSapphireWhite, description: "Buat lamaran, kawinan, atau harian" },
  { name: "Kalung", image: IMG.necklaceFeatherRose, description: "Dari yang tipis sampai yang nyolok" },
  { name: "Gelang", image: IMG.braceletTurquoise, description: "Enak dipakai tiap hari, nggak ribet" },
  { name: "Anting", image: IMG.earringPaveHoopLarge, description: "Stud kecil sampai hoop besar" },
];

const MATERIALS = ["Emas 18K", "Emas Putih", "Rose Gold", "Perak Sterling"];
const RING_SIZES = ["5", "6", "7", "8", "9"];
const CHAIN_SIZES = ['16"', '18"', '20"', '22"'];
const ONE_SIZE = ["One Size"];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "eternal-solitaire-ring",
    name: "Eternal Solitaire Ring",
    category: "Cincin",
    price: 8500000,
    compareAtPrice: 10500000,
    description:
      "Batu utama 6mm potongan brilliant, dipasang di 4 cakar biar cahayanya nggak ketutupan. Yang paling sering dipilih buat lamaran.",
    materials: MATERIALS,
    sizes: RING_SIZES,
    images: [IMG.ringSolitaire, IMG.ringSapphireWhite],
    isFeatured: true,
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: "p2",
    slug: "aurora-wedding-band",
    name: "Aurora Wedding Band",
    category: "Cincin",
    price: 6200000,
    description:
      "Polos dengan alur pahatan halus di sisi luar. Nggak nyangkut di baju, aman dipakai kerja tiap hari.",
    materials: MATERIALS,
    sizes: RING_SIZES,
    images: [IMG.ringSapphireWhite, IMG.ringBlueBlack],
    rating: 4.8,
    reviewCount: 94,
  },
  {
    id: "p3",
    slug: "vintage-halo-ring",
    name: "Vintage Halo Ring",
    category: "Cincin",
    price: 9800000,
    isNew: true,
    description:
      "Batu utama dikelilingi batu-batu kecil biar keliatan lebih besar dari ukuran aslinya. Paling laris bulan ini.",
    materials: MATERIALS,
    sizes: RING_SIZES,
    images: [IMG.ringBlueBlack, IMG.ringSolitaire],
    isFeatured: true,
    rating: 5.0,
    reviewCount: 61,
  },
  {
    id: "p4",
    slug: "golden-cascade-necklace",
    name: "Golden Cascade Necklace",
    category: "Kalung",
    price: 7400000,
    description:
      "Tiga untai emas dengan panjang beda-beda, jadi nggak keliatan numpuk. Bisa dipakai sendiri atau ditambah kalung tipis lain.",
    materials: MATERIALS,
    sizes: CHAIN_SIZES,
    images: [IMG.necklacePearGold, IMG.necklaceHaloVelvet],
    isFeatured: true,
    rating: 4.7,
    reviewCount: 152,
  },
  {
    id: "p5",
    slug: "pearl-whisper-necklace",
    name: "Pearl Whisper Necklace",
    category: "Kalung",
    price: 5600000,
    compareAtPrice: 6900000,
    description:
      "Mutiara air tawar asli, bukan imitasi — makanya ukurannya nggak seragam sempurna. Itu tandanya asli, bukan cacat.",
    materials: MATERIALS,
    sizes: CHAIN_SIZES,
    images: [IMG.necklaceHaloVelvet, IMG.necklaceLayeredSilver],
    rating: 4.9,
    reviewCount: 77,
  },
  {
    id: "p6",
    slug: "minimalist-bar-necklace",
    name: "Minimalist Bar Necklace",
    category: "Kalung",
    price: 3200000,
    isNew: true,
    description:
      "Satu batang emas polos, panjang rantai bisa disesuaikan. Paling banyak dipakai buat ke kantor.",
    materials: MATERIALS,
    sizes: CHAIN_SIZES,
    images: [IMG.necklaceLayeredSilver, IMG.necklacePearSilver],
    rating: 4.6,
    reviewCount: 43,
  },
  {
    id: "p7",
    slug: "woven-gold-bangle",
    name: "Woven Gold Bangle",
    category: "Gelang",
    price: 4800000,
    description:
      "Motif anyaman dikerjakan manual, jadi tiap pcs ada beda kecil di teksturnya. Bukan hasil cetakan pabrik.",
    materials: MATERIALS,
    sizes: ONE_SIZE,
    images: [IMG.braceletTurquoise, IMG.braceletDiamond],
    isFeatured: true,
    rating: 4.8,
    reviewCount: 66,
  },
  {
    id: "p8",
    slug: "diamond-tennis-bracelet",
    name: "Diamond Tennis Bracelet",
    category: "Gelang",
    price: 12500000,
    compareAtPrice: 14200000,
    description:
      "Berlian kecil berjejer sepanjang gelang. Paling berat di koleksi kami, sekitar 12 gram.",
    materials: MATERIALS,
    sizes: ONE_SIZE,
    images: [IMG.braceletDiamond, IMG.braceletTurquoise],
    rating: 5.0,
    reviewCount: 39,
  },
  {
    id: "p9",
    slug: "infinity-chain-bracelet",
    name: "Infinity Chain Bracelet",
    category: "Gelang",
    price: 3600000,
    isNew: true,
    description:
      "Rantai dengan liontin infinity kecil di tengah. Bisa diperpendek pakai jump ring tambahan, gratis kalau diminta.",
    materials: MATERIALS,
    sizes: ONE_SIZE,
    images: [IMG.braceletTurquoise, IMG.braceletDiamond],
    rating: 4.7,
    reviewCount: 52,
  },
  {
    id: "p10",
    slug: "cascade-drop-earrings",
    name: "Cascade Drop Earrings",
    category: "Anting",
    price: 4200000,
    description:
      "Tiga tingkat, total panjang 4cm. Ringan, nggak bikin kuping kebawa turun walau dipakai seharian.",
    materials: MATERIALS,
    sizes: ONE_SIZE,
    images: [IMG.earringDropPear, IMG.earringTwistedHoop],
    isFeatured: true,
    rating: 4.8,
    reviewCount: 88,
  },
  {
    id: "p11",
    slug: "classic-stud-earrings",
    name: "Classic Stud Earrings",
    category: "Anting",
    price: 2800000,
    description:
      "Satu batu, satu cakar 4-prong. Sering dibeli dua pasang sekaligus buat dipakai gantian.",
    materials: MATERIALS,
    sizes: ONE_SIZE,
    images: [IMG.earringStudCeramic, IMG.earringDropPear],
    rating: 4.9,
    reviewCount: 210,
  },
  {
    id: "p12",
    slug: "statement-hoop-earrings",
    name: "Statement Hoop Earrings",
    category: "Anting",
    price: 3900000,
    compareAtPrice: 4700000,
    description:
      "Diameter 3.5cm, agak berat jadi mending dilepas kalau mau tidur. Buat acara, bukan harian.",
    materials: MATERIALS,
    sizes: ONE_SIZE,
    images: [IMG.earringPaveHoopLarge, IMG.earringPaveHoopSmall],
    rating: 4.6,
    reviewCount: 34,
  },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, limit);
}

export function categoryToJewelVariant(category: ProductCategory) {
  switch (category) {
    case "Cincin":
      return "ring" as const;
    case "Kalung":
      return "necklace" as const;
    case "Gelang":
      return "bracelet" as const;
    case "Anting":
      return "earring" as const;
  }
}

export function formatIDR(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
