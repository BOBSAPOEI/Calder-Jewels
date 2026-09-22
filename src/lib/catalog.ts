import { createClient } from "./supabase/server";
import { PRODUCTS } from "./products";
import { Product } from "./types";
import { mapDbProductRow, ProductRow } from "./product-mapper";

/**
 * Reads the live product catalog from Supabase when configured and
 * populated; falls back to the static demo catalog (src/lib/products.ts)
 * otherwise, so the storefront never breaks before an admin has added
 * real products.
 */
export async function getCatalog(): Promise<Product[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return PRODUCTS;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return PRODUCTS;
    return (data as ProductRow[]).map(mapDbProductRow);
  } catch {
    return PRODUCTS;
  }
}
