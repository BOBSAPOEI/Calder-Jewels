import type { Metadata } from "next";
import StoresFinder from "./StoresFinder";

export const metadata: Metadata = {
  title: "Bengkel Kami — Calder Jewels",
  description:
    "Satu bengkel sekaligus showroom di Surabaya. Kabari lewat WhatsApp dulu sebelum mampir.",
};

export default function StoresPage() {
  return <StoresFinder />;
}
