"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { formatIDR } from "@/lib/products";
import CardPreview from "./CardPreview";

export type PaymentMethod = "card" | "va" | "ewallet";

const BANKS = ["BCA", "Mandiri", "BNI", "BRI"] as const;
const EWALLETS = ["GoPay", "OVO", "DANA", "ShopeePay"] as const;

function formatCardNumber(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  return digits.match(/.{1,4}/g)?.join(" ") ?? digits;
}

function formatExpiry(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function PaymentGateway({
  method,
  onMethodChange,
  orderRef,
  subtotal,
  deliveryFee,
  giftWrapFee,
  total,
  submitting,
  onBack,
  onSubmit,
}: {
  method: PaymentMethod;
  onMethodChange: (m: PaymentMethod) => void;
  orderRef: string;
  subtotal: number;
  deliveryFee: number;
  giftWrapFee: number;
  total: number;
  submitting: boolean;
  onBack: () => void;
  onSubmit: (paymentLabel: string) => void;
}) {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cvvFocused, setCvvFocused] = useState(false);
  const [bank, setBank] = useState<(typeof BANKS)[number]>("BCA");
  const [ewallet, setEwallet] = useState<(typeof EWALLETS)[number]>("GoPay");

  const vaNumber = useMemo(() => {
    const seed = orderRef.replace(/\D/g, "").padEnd(10, "0").slice(0, 10);
    return `8807${seed}`;
  }, [orderRef]);

  const canSubmit =
    method === "card"
      ? cardNumber.replace(/\s/g, "").length >= 16 && cardName.trim().length > 1 && expiry.length === 5 && cvv.length >= 3
      : true;

  function handleSubmit() {
    if (!canSubmit || submitting) return;
    const label =
      method === "card"
        ? "Kartu Kredit"
        : method === "va"
        ? `Virtual Account ${bank}`
        : `E-Wallet ${ewallet}`;
    onSubmit(label);
  }

  return (
    <motion.div {...fadeUp} className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <h2 className="font-display text-2xl text-foreground">Pembayaran</h2>
        <p className="mt-1 text-xs text-muted">
          Simulasi checkout — tidak ada dana nyata diproses. Pesanan tetap
          dikonfirmasi ulang lewat WhatsApp.
        </p>

        <div className="mt-5 flex gap-2">
          {(
            [
              ["card", "Kartu Kredit"],
              ["va", "Virtual Account"],
              ["ewallet", "E-Wallet"],
            ] as [PaymentMethod, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => onMethodChange(key)}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                method === key
                  ? "bg-foreground text-background"
                  : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {method === "card" && (
          <div className="mt-6 flex flex-col gap-6">
            <CardPreview number={cardNumber} name={cardName} expiry={expiry} cvv={cvv} flipped={cvvFocused} />
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-wide text-muted">Nomor Kartu</span>
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  inputMode="numeric"
                  className="input-field font-mono"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-wide text-muted">Nama Pemegang Kartu</span>
                <input
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  placeholder="SESUAI KARTU"
                  className="input-field"
                />
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-wide text-muted">Berlaku Hingga</span>
                  <input
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    className="input-field"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-wide text-muted">CVV</span>
                  <input
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    onFocus={() => setCvvFocused(true)}
                    onBlur={() => setCvvFocused(false)}
                    placeholder="123"
                    inputMode="numeric"
                    className="input-field"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {method === "va" && (
          <div className="mt-6 flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {BANKS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBank(b)}
                  className={`px-4 py-2 text-xs font-medium transition-colors ${
                    bank === b
                      ? "bg-foreground text-background"
                      : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="border border-foreground/10 bg-surface p-5">
              <p className="text-xs uppercase tracking-wide text-muted">
                Nomor Virtual Account {bank}
              </p>
              <p className="mt-1.5 font-mono text-xl tracking-wide text-foreground">
                {vaNumber}
              </p>
              <p className="mt-2 text-xs text-muted">
                Transfer sesuai total tagihan sebelum kedaluwarsa. Nomor ini simulasi.
              </p>
            </div>
          </div>
        )}

        {method === "ewallet" && (
          <div className="mt-6 flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {EWALLETS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setEwallet(w)}
                  className={`px-4 py-2 text-xs font-medium transition-colors ${
                    ewallet === w
                      ? "bg-foreground text-background"
                      : "border border-foreground/15 text-foreground/70 hover:border-foreground/40"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
            <div className="flex flex-col items-center gap-3 border border-foreground/10 bg-surface p-8 text-center">
              <div className="h-32 w-32 border border-dashed border-foreground/25 bg-background" />
              <p className="text-xs text-muted">
                Scan QR ini dengan aplikasi {ewallet} kamu (simulasi).
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="h-fit border border-foreground/10 bg-surface p-6">
        <h3 className="font-display text-lg text-foreground">Ringkasan Pesanan</h3>
        <div className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between text-foreground/70">
            <span>Subtotal</span>
            <span>{formatIDR(subtotal)}</span>
          </div>
          <div className="flex justify-between text-foreground/70">
            <span>Ongkir</span>
            <span>{deliveryFee === 0 ? "Gratis" : formatIDR(deliveryFee)}</span>
          </div>
          {giftWrapFee > 0 && (
            <div className="flex justify-between text-foreground/70">
              <span>Gift wrap</span>
              <span>{formatIDR(giftWrapFee)}</span>
            </div>
          )}
          <div className="mt-2 flex justify-between border-t hairline pt-3 text-base font-medium text-foreground">
            <span>Total</span>
            <span>{formatIDR(total)}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className="bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "Memproses..." : `Bayar ${formatIDR(total)}`}
          </button>
          <button
            type="button"
            onClick={onBack}
            disabled={submitting}
            className="border border-foreground/20 px-6 py-3 text-sm text-foreground transition-colors hover:border-foreground/50 disabled:opacity-50"
          >
            Kembali
          </button>
        </div>
      </div>
    </motion.div>
  );
}
