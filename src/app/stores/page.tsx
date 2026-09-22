import type { Metadata } from "next";
import StoresFinder from "./StoresFinder";

export const metadata: Metadata = {
  title: "Temukan Toko Kami — Calder Jewels",
  description:
    "Kunjungi butik Calder Jewels terdekat untuk lihat dan coba koleksi langsung.",
};

export default function StoresPage() {
  return <StoresFinder />;
}
