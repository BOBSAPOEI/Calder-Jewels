"use client";

import { useEffect, useState } from "react";
import { createClient } from "./supabase/client";
import { PRODUCTS } from "./products";
import { Product } from "./types";
import { mapDbProductRow, ProductRow } from "./product-mapper";

/**
 * Client-side counterpart to getCatalog(): fetches products from
 * Supabase on mount, falling back to the static demo catalog when
 * Supabase isn't configured or the table is empty.
 */
export function useCatalog() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let supabase;
    try {
      supabase = createClient();
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time fallback when Supabase isn't configured, not a sync loop
      setLoading(false);
      return;
    }

    supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setProducts((data as ProductRow[]).map(mapDbProductRow));
        }
        setLoading(false);
      });
  }, []);

  return { products, loading };
}
