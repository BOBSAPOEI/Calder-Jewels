"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "calder-jewels-newsletter";

export function useNewsletter() {
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function subscribe(email: string) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      return false;
    }
    try {
      const list: string[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (!list.includes(email.trim())) list.push(email.trim());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore storage errors
    }
    setStatus("done");
    return true;
  }

  return { status, setStatus, subscribe };
}

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const { status, setStatus, subscribe } = useNewsletter();

  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="eyebrow">Calder Circle</p>
        <h2 className="mt-3 font-display text-4xl font-light text-foreground sm:text-5xl">
          Jadi yang pertama tahu
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          Koleksi baru, undangan private viewing di butik, dan 10% untuk pesanan pertamamu. Paling banyak dua
          email sebulan.
        </p>

        <AnimatePresence mode="wait">
          {status === "done" ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-10 max-w-md border hairline bg-background px-6 py-8"
            >
              <p className="font-display text-2xl text-foreground">Selamat datang di Calder Circle</p>
              <p className="mt-2 text-sm text-muted">
                Kode <span className="font-semibold text-foreground">CALDER10</span> sudah aktif untuk pesanan
                pertamamu.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              exit={{ opacity: 0 }}
              onSubmit={(e) => {
                e.preventDefault();
                if (!consent) {
                  setStatus("error");
                  return;
                }
                subscribe(email);
              }}
              className="mx-auto mt-10 max-w-md text-left"
            >
              <div className="flex border-b border-foreground">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Alamat email"
                  aria-label="Alamat email"
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-foreground/40"
                />
                <button type="submit" className="shrink-0 py-3 pl-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
                  Daftar →
                </button>
              </div>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-foreground"
                />
                Saya setuju menerima email dari Calder Jewels dan dapat berhenti berlangganan kapan saja.
              </label>
              {status === "error" && (
                <p className="mt-3 text-xs text-blush-deep">
                  {consent ? "Masukkan alamat email yang valid." : "Centang persetujuan terlebih dahulu."}
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
