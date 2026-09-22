"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Product, ProductCategory } from "@/lib/types";

const CATEGORIES: ProductCategory[] = ["Cincin", "Kalung", "Gelang", "Anting"];
const MATERIAL_OPTIONS = ["Emas 18K", "Emas Putih", "Rose Gold", "Perak Sterling"];

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const isEdit = Boolean(product);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [category, setCategory] = useState<ProductCategory>(product?.category ?? "Cincin");
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [compareAtPrice, setCompareAtPrice] = useState(
    product?.compareAtPrice ? String(product.compareAtPrice) : ""
  );
  const [description, setDescription] = useState(product?.description ?? "");
  const [materials, setMaterials] = useState<string[]>(product?.materials ?? []);
  const [sizes, setSizes] = useState(product?.sizes.join(", ") ?? "");
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [isNew, setIsNew] = useState(isEdit ? product?.isNew ?? false : true);
  const [isFeatured, setIsFeatured] = useState(product?.isFeatured ?? false);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function toggleMaterial(m: string) {
    setMaterials((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const supabase = createClient();
      const uploaded: string[] = [];
      for (const file of files) {
        const ext = file.name.split(".").pop() || "jpg";
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(path, file);
        if (uploadError) {
          setError(uploadError.message);
          continue;
        }
        const { data } = supabase.storage.from("product-images").getPublicUrl(path);
        uploaded.push(data.publicUrl);
      }
      setImages((prev) => [...prev, ...uploaded]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Supabase belum dikonfigurasi — cek .env.local"
      );
    }
    setUploading(false);
    e.target.value = "";
  }

  function removeImage(url: string) {
    setImages((prev) => prev.filter((img) => img !== url));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (images.length === 0) {
      setError("Tambahkan minimal 1 gambar produk.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const payload = {
        slug: slug || slugify(name),
        name,
        category,
        price: Number(price) || 0,
        compare_at_price: compareAtPrice ? Number(compareAtPrice) : null,
        description,
        materials,
        sizes: sizes
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        images,
        is_new: isNew,
        is_featured: isFeatured,
      };

      const { error: dbError } = isEdit
        ? await supabase.from("products").update(payload).eq("id", product!.id)
        : await supabase.from("products").insert(payload);

      if (dbError) {
        setError(dbError.message);
        setSaving(false);
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Supabase belum dikonfigurasi — cek .env.local"
      );
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl px-6 py-16 lg:px-8">
      <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
        Admin
      </p>
      <h1 className="mt-3 font-display text-3xl text-foreground">
        {isEdit ? "Edit Produk" : "Tambah Produk"}
      </h1>

      <div className="mt-8 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Nama Produk</span>
          <input
            required
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            className="input-field"
            placeholder="Eternal Solitaire Ring"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Slug (URL)</span>
          <input
            required
            value={slug}
            onChange={(e) => {
              setSlug(slugify(e.target.value));
              setSlugTouched(true);
            }}
            className="input-field"
            placeholder="eternal-solitaire-ring"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Kategori</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            className="input-field"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wide text-muted">Harga (Rp)</span>
            <input
              required
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="input-field"
              placeholder="8500000"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wide text-muted">
              Harga Coret (opsional)
            </span>
            <input
              type="number"
              min={0}
              value={compareAtPrice}
              onChange={(e) => setCompareAtPrice(e.target.value)}
              className="input-field"
              placeholder="10500000"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Deskripsi</span>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field resize-none"
            placeholder="Batu utama 6mm potongan brilliant..."
          />
        </label>

        <div>
          <p className="text-xs uppercase tracking-wide text-muted">Material</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {MATERIAL_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => toggleMaterial(m)}
                className={`px-3 py-1.5 text-xs transition-colors ${
                  materials.includes(m)
                    ? "bg-foreground text-background"
                    : "border border-foreground/15 text-foreground/70"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">
            Ukuran (pisahkan dengan koma)
          </span>
          <input
            required
            value={sizes}
            onChange={(e) => setSizes(e.target.value)}
            className="input-field"
            placeholder="5, 6, 7, 8, 9 atau One Size"
          />
        </label>

        <div>
          <p className="text-xs uppercase tracking-wide text-muted">Gambar Produk</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {images.map((url) => (
              <div key={url} className="relative h-20 w-20 shrink-0 overflow-hidden bg-surface">
                <Image src={url} alt="" fill sizes="80px" className="object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(url)}
                  className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white"
                  aria-label="Hapus gambar"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            ))}
            <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-foreground/25 text-muted transition-colors hover:border-foreground/50">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
                disabled={uploading}
              />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className="text-[10px]">{uploading ? "..." : "Unggah"}</span>
            </label>
          </div>
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input type="checkbox" checked={isNew} onChange={(e) => setIsNew(e.target.checked)} />
            Tandai &ldquo;Baru&rdquo;
          </label>
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            Tampilkan di Produk Unggulan
          </label>
        </div>

        {error && <p className="text-xs text-blush-deep">{error}</p>}

        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            disabled={saving || uploading}
            className="flex-1 bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah Produk"}
          </button>
        </div>
      </div>
    </form>
  );
}
