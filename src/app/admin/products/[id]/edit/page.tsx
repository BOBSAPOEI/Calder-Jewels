import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { mapDbProductRow, ProductRow } from "@/lib/product-mapper";
import ProductForm from "@/components/admin/ProductForm";

export const metadata = { title: "Edit Produk — Admin Calder Jewels" };
export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    notFound();
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) notFound();

  return <ProductForm product={mapDbProductRow(data as ProductRow)} />;
}
