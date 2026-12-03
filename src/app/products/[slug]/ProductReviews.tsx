"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Product } from "@/lib/types";
import { Review, ratingBreakdown, reviewsFor } from "@/lib/reviews";
import { Stars } from "@/components/ProductCard";

export default function ProductReviews({ product }: { product: Product }) {
  const breakdown = useMemo(() => ratingBreakdown(product), [product]);
  const [extra, setExtra] = useState<Review[]>([]);
  const [filter, setFilter] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ name: "", rating: 5, title: "", body: "" });
  const [sent, setSent] = useState(false);

  const reviews = [...extra, ...reviewsFor(product)].filter((r) => filter === null || r.rating === filter);
  const total = breakdown.reduce((s, b) => s + b.count, 0);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.body.trim()) return;
    setExtra((prev) => [
      {
        name: form.name.trim(),
        city: "",
        rating: form.rating,
        title: form.title.trim() || "Ulasan baru",
        body: form.body.trim(),
        date: new Date().toISOString().slice(0, 10),
        variant: product.materials[0] ?? "",
      },
      ...prev,
    ]);
    setForm({ name: "", rating: 5, title: "", body: "" });
    setSent(true);
    setFormOpen(false);
  }

  return (
    <section id="ulasan" className="scroll-mt-32 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="eyebrow">Ulasan terverifikasi</p>
          <h2 className="mt-3 font-display text-4xl font-light text-foreground sm:text-5xl">Kata mereka</h2>
        </div>

        <div className="grid gap-14 lg:grid-cols-[320px_1fr]">
          <div>
            <div className="flex items-end gap-4">
              <span className="font-display text-7xl font-light leading-none">{product.rating.toFixed(1)}</span>
              <div className="pb-2">
                <Stars rating={product.rating} size={14} />
                <p className="mt-1 text-xs text-muted">{product.reviewCount} ulasan</p>
              </div>
            </div>
            <ul className="mt-8 flex flex-col gap-2.5">
              {breakdown.map((b) => (
                <li key={b.stars}>
                  <button
                    onClick={() => setFilter(filter === b.stars ? null : b.stars)}
                    className={`flex w-full items-center gap-3 text-xs ${filter === b.stars ? "text-foreground" : "text-muted hover:text-foreground"}`}
                  >
                    <span className="w-8 text-left">{b.stars} ★</span>
                    <span className="h-1 flex-1 bg-foreground/10">
                      <span className="block h-1 bg-foreground" style={{ width: `${(b.count / total) * 100}%` }} />
                    </span>
                    <span className="w-8 text-right">{b.count}</span>
                  </button>
                </li>
              ))}
            </ul>
            {filter !== null && (
              <button onClick={() => setFilter(null)} className="link-underline mt-4 text-[11px] uppercase tracking-[0.15em]">
                Tampilkan semua
              </button>
            )}
            <button onClick={() => setFormOpen((v) => !v)} className="btn-outline mt-8 w-full">
              Tulis ulasan
            </button>
            {sent && <p className="mt-3 text-xs text-muted">Terima kasih! Ulasanmu sudah ditambahkan.</p>}
          </div>

          <div>
            <AnimatePresence>
              {formOpen && (
                <motion.form
                  onSubmit={submit}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mb-10 overflow-hidden"
                >
                  <div className="grid gap-4 bg-surface p-6 sm:grid-cols-2">
                    <input
                      required
                      placeholder="Nama"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                    />
                    <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          type="button"
                          key={n}
                          onClick={() => setForm({ ...form, rating: n })}
                          aria-label={`${n} bintang`}
                          className={`text-2xl ${n <= form.rating ? "text-foreground" : "text-foreground/20"}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <input
                      placeholder="Judul ulasan"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      className="input-field sm:col-span-2"
                    />
                    <textarea
                      required
                      rows={4}
                      placeholder="Ceritakan pengalamanmu"
                      value={form.body}
                      onChange={(e) => setForm({ ...form, body: e.target.value })}
                      className="input-field sm:col-span-2"
                    />
                    <button type="submit" className="btn-primary sm:col-span-2 sm:justify-self-start">
                      Kirim ulasan
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {reviews.length === 0 ? (
              <p className="text-sm text-muted">Belum ada ulasan dengan rating ini.</p>
            ) : (
              <ul className="divide-y divide-foreground/10 border-y hairline">
                {reviews.map((r, i) => (
                  <li key={`${r.name}-${i}`} className="grid gap-4 py-8 sm:grid-cols-[180px_1fr]">
                    <div>
                      <p className="text-sm text-foreground">{r.name}</p>
                      {r.city && <p className="text-xs text-muted">{r.city}</p>}
                      <p className="mt-2 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-muted">
                        <span className="text-foreground">✓</span> Pembeli terverifikasi
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <Stars rating={r.rating} size={12} />
                        <span className="text-xs text-muted">
                          {new Date(`${r.date}T12:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                        </span>
                      </div>
                      <p className="mt-3 font-display text-xl text-foreground">{r.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/75">{r.body}</p>
                      {r.variant && <p className="mt-3 text-xs text-muted">Varian: {r.variant}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
