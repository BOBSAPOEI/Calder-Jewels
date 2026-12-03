import { Product } from "./types";

export type Review = {
  name: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  variant: string;
};

const POOL: Omit<Review, "variant">[] = [
  {
    name: "Ayu S.",
    city: "Jakarta",
    rating: 5,
    title: "Lebih cantik dari foto",
    body: "Kilau batunya luar biasa waktu kena cahaya matahari. Kotaknya juga mewah, cocok untuk hadiah. Pengiriman tepat waktu.",
    date: "2026-11-12",
  },
  {
    name: "Rizky H.",
    city: "Bandung",
    rating: 5,
    title: "Ukuran pas, pelayanan ramah",
    body: "Sempat ragu soal ukuran, tapi penasihatnya sabar membantu lewat WhatsApp. Hasilnya pas sekali tanpa perlu tukar.",
    date: "2026-10-28",
  },
  {
    name: "Maya L.",
    city: "Surabaya",
    rating: 4,
    title: "Detailnya rapi",
    body: "Finishing sangat rapi dan nyaman dipakai seharian. Hanya pengirimannya sehari lebih lama dari estimasi.",
    date: "2026-10-03",
  },
  {
    name: "Clarissa W.",
    city: "Bali",
    rating: 5,
    title: "Grafirnya halus sekali",
    body: "Saya tambahkan inisial dan tanggal, hasil grafirnya tipis dan elegan. Benar-benar terasa personal.",
    date: "2026-09-19",
  },
  {
    name: "Dimas A.",
    city: "Semarang",
    rating: 5,
    title: "Pembelian kedua",
    body: "Sudah kedua kalinya beli di Calder. Kualitas konsisten, dan foto sebelum pengiriman bikin tenang.",
    date: "2026-08-30",
  },
];

/** Deterministic sample reviews derived from the product, for display. */
export function reviewsFor(product: Product): Review[] {
  const seed = product.slug.length;
  return Array.from({ length: 3 }).map((_, i) => {
    const r = POOL[(seed + i) % POOL.length];
    return { ...r, variant: product.materials[(seed + i) % Math.max(1, product.materials.length)] ?? "" };
  });
}

/** Approximate star distribution that matches the average rating. */
export function ratingBreakdown(product: Product) {
  const total = Math.max(product.reviewCount, 1);
  const avg = product.rating;
  const five = Math.round(total * Math.min(0.95, Math.max(0.45, (avg - 3.6) / 1.4)));
  const four = Math.round((total - five) * 0.7);
  const three = Math.round((total - five - four) * 0.6);
  const two = Math.round((total - five - four - three) * 0.6);
  const one = Math.max(0, total - five - four - three - two);
  return [
    { stars: 5, count: five },
    { stars: 4, count: four },
    { stars: 3, count: three },
    { stars: 2, count: two },
    { stars: 1, count: one },
  ];
}
