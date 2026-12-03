"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RING_SIZES } from "@/lib/service-info";
import { ProductCategory } from "@/lib/types";
import { luxuryEase } from "@/lib/motion";

const CHAIN_GUIDE = [
  { length: '16"', cm: "40 cm", fit: "Tepat di pangkal leher — choker" },
  { length: '18"', cm: "45 cm", fit: "Di tulang selangka — paling populer" },
  { length: '20"', cm: "50 cm", fit: "Sedikit di bawah tulang selangka" },
  { length: '22"', cm: "55 cm", fit: "Di atas garis dada — cocok untuk layering" },
];

export default function SizeGuideModal({
  open,
  onClose,
  category,
}: {
  open: boolean;
  onClose: () => void;
  category: ProductCategory;
}) {
  const [tab, setTab] = useState<"cincin" | "kalung">(category === "Kalung" ? "kalung" : "cincin");
  const [circ, setCirc] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const circNum = parseFloat(circ.replace(",", "."));
  const recommended = Number.isFinite(circNum)
    ? RING_SIZES.reduce((best, s) =>
        Math.abs(s.circumference - circNum) < Math.abs(best.circumference - circNum) ? s : best
      )
    : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[75] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/45" onClick={onClose} />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: luxuryEase }}
            className="relative h-full w-full max-w-lg overflow-y-auto bg-background"
            role="dialog"
            aria-label="Panduan ukuran"
          >
            <div className="sticky top-0 flex items-center justify-between border-b hairline bg-background px-7 py-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em]">Panduan Ukuran</p>
              <button onClick={onClose} aria-label="Tutup">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="px-7 py-8">
              <div className="flex gap-6 border-b hairline">
                {(["cincin", "kalung"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`-mb-px border-b pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                      tab === t ? "border-foreground text-foreground" : "border-transparent text-foreground/40"
                    }`}
                  >
                    {t === "cincin" ? "Cincin" : "Kalung"}
                  </button>
                ))}
              </div>

              {tab === "cincin" ? (
                <>
                  <h3 className="mt-8 font-display text-3xl font-light">Temukan ukuran cincinmu</h3>
                  <ol className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-foreground/75">
                    <li><b className="font-semibold text-foreground">1.</b> Lilitkan benang atau kertas tipis di pangkal jari.</li>
                    <li><b className="font-semibold text-foreground">2.</b> Tandai titik pertemuannya, lalu ukur panjangnya dalam milimeter.</li>
                    <li><b className="font-semibold text-foreground">3.</b> Masukkan hasilnya di bawah — kami sarankan ukuran terdekat.</li>
                  </ol>

                  <div className="mt-6 bg-surface p-5">
                    <label className="text-[11px] uppercase tracking-[0.2em] text-muted" htmlFor="circ">
                      Keliling jari (mm)
                    </label>
                    <div className="mt-2 flex items-center gap-4">
                      <input
                        id="circ"
                        inputMode="decimal"
                        value={circ}
                        onChange={(e) => setCirc(e.target.value)}
                        placeholder="cth. 52"
                        className="input-field w-32"
                      />
                      {recommended && (
                        <p className="text-sm">
                          Ukuran disarankan: <span className="font-display text-2xl">US {recommended.size}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <table className="mt-8 w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-foreground text-[11px] uppercase tracking-[0.15em] text-muted">
                        <th className="py-3 font-normal">Ukuran US</th>
                        <th className="py-3 font-normal">Diameter</th>
                        <th className="py-3 font-normal">Keliling</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RING_SIZES.map((s) => (
                        <tr key={s.size} className={`border-b hairline ${recommended?.size === s.size ? "bg-surface" : ""}`}>
                          <td className="py-3">{s.size}</td>
                          <td className="py-3">{s.diameter} mm</td>
                          <td className="py-3">{s.circumference} mm</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              ) : (
                <>
                  <h3 className="mt-8 font-display text-3xl font-light">Panjang rantai</h3>
                  <p className="mt-3 text-sm text-muted">Semua kalung dapat dipendekkan gratis — cukup tulis di catatan pesanan.</p>
                  <ul className="mt-6 divide-y divide-foreground/10 border-y hairline">
                    {CHAIN_GUIDE.map((c) => (
                      <li key={c.length} className="flex items-center justify-between gap-4 py-4">
                        <span className="font-display text-2xl">{c.length}</span>
                        <span className="text-xs text-muted">{c.cm}</span>
                        <span className="max-w-[55%] text-right text-sm text-foreground/75">{c.fit}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-10 border hairline p-5 text-sm leading-relaxed text-foreground/75">
                Masih ragu? Kami kirimkan <b className="font-semibold text-foreground">ring sizer gratis</b> ke alamatmu, atau
                tukar ukuran gratis dalam 14 hari setelah barang diterima.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
