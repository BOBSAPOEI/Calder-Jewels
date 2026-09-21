import { Suspense } from "react";
import ProductsCatalog from "./ProductsCatalog";

export const metadata = {
  title: "Koleksi — Calder Jewels",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsCatalog />
    </Suspense>
  );
}
