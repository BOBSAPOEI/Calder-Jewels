"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function CheckoutModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, subtotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const link = buildWhatsAppLink(items, { name, phone, address, notes });
    window.open(link, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    clearCart();
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setPhone("");
      setAddress("");
      setNotes("");
    }, 300);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="glass-panel relative w-full max-w-md rounded-2xl p-6 sm:p-8"
          >
            <button
              onClick={handleClose}
              className="absolute right-5 top-5 text-foreground/60 hover:text-gold-soft"
              aria-label="Tutup"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {!submitted ? (
              <>
                <h2 className="font-display text-2xl text-foreground">
                  Selesaikan Pesanan
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Lengkapi data berikut, pesanan akan dikonfirmasi via WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  <Field label="Nama Lengkap">
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama kamu"
                      className="input-field"
                    />
                  </Field>
                  <Field label="Nomor WhatsApp">
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xx xxxx xxxx"
                      className="input-field"
                    />
                  </Field>
                  <Field label="Alamat Pengiriman">
                    <textarea
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Alamat lengkap"
                      rows={3}
                      className="input-field resize-none"
                    />
                  </Field>
                  <Field label="Catatan (opsional)">
                    <input
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: gift wrap, ukir nama, dll"
                      className="input-field"
                    />
                  </Field>

                  <div className="mt-2 flex items-center justify-between border-t hairline pt-4 text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span className="font-display text-lg text-gold-soft">
                      {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        maximumFractionDigits: 0,
                      }).format(subtotal)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={items.length === 0}
                    className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm5.7 14.3c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.6-.6-2.9-1.3-4.8-4.2-5-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.1.3-.3.5-.1.2-.3.3-.4.5-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.6-.1.2.1 1.5.7 1.7.8.2.1.4.2.5.3.1.2.1.9-.1 1.6Z" />
                    </svg>
                    Pesan via WhatsApp
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center py-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold-soft">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-xl text-foreground">
                  Pesanan Terkirim!
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Ringkasan pesanan kamu sudah terbuka di WhatsApp. Admin Calder
                  Jewels akan segera menghubungi kamu untuk konfirmasi.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-6 rounded-full border border-gold/50 px-6 py-2.5 text-sm text-gold-soft hover:bg-gold/10"
                >
                  Kembali Belanja
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs uppercase tracking-wide text-muted">{label}</span>
      {children}
    </label>
  );
}
