"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { formatIDR } from "@/lib/products";

export type DeliveryMethod = "reguler" | "express";

export const DELIVERY_OPTIONS: Record<
  DeliveryMethod,
  { label: string; eta: string; fee: number }
> = {
  reguler: { label: "Reguler", eta: "3-5 hari kerja", fee: 0 },
  express: { label: "Express", eta: "1-2 hari kerja", fee: 75000 },
};

export const GIFT_WRAP_FEE = 35000;

export default function DeliveryGiftOptions({
  delivery,
  onDeliveryChange,
  giftWrap,
  onGiftWrapChange,
  onBack,
  onNext,
}: {
  delivery: DeliveryMethod;
  onDeliveryChange: (v: DeliveryMethod) => void;
  giftWrap: boolean;
  onGiftWrapChange: (v: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <motion.div {...fadeUp} className="flex flex-col gap-6">
      <h2 className="font-display text-2xl text-foreground">
        Pengiriman & Kemasan
      </h2>

      <div>
        <p className="text-xs uppercase tracking-wide text-muted">Metode Pengiriman</p>
        <div className="mt-3 flex flex-col gap-3">
          {(Object.entries(DELIVERY_OPTIONS) as [DeliveryMethod, typeof DELIVERY_OPTIONS.reguler][]).map(
            ([key, opt]) => (
              <label
                key={key}
                className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                  delivery === key
                    ? "border-foreground bg-surface"
                    : "border-foreground/15 hover:border-foreground/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={delivery === key}
                    onChange={() => onDeliveryChange(key)}
                    className="accent-foreground"
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{opt.label}</p>
                    <p className="text-xs text-muted">{opt.eta}</p>
                  </div>
                </div>
                <span className="text-sm text-foreground">
                  {opt.fee === 0 ? "Gratis" : formatIDR(opt.fee)}
                </span>
              </label>
            )
          )}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-muted">Kemasan</p>
        <label
          className={`mt-3 flex cursor-pointer items-start justify-between gap-3 border px-4 py-3.5 transition-colors ${
            giftWrap ? "border-foreground bg-surface" : "border-foreground/15 hover:border-foreground/30"
          }`}
        >
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => onGiftWrapChange(e.target.checked)}
              className="mt-0.5 accent-foreground"
            />
            <div>
              <p className="text-sm font-medium text-foreground">
                Luxury Gift Wrapping
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Kotak beludru + pita satin, kartu ucapan tulis tangan.
              </p>
            </div>
          </div>
          <span className="shrink-0 text-sm text-foreground">
            {formatIDR(GIFT_WRAP_FEE)}
          </span>
        </label>
      </div>

      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="border border-foreground/20 px-6 py-3.5 text-sm text-foreground transition-colors hover:border-foreground/50"
        >
          Kembali
        </button>
        <button
          type="button"
          onClick={onNext}
          className="flex-1 bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Lanjut ke Pembayaran
        </button>
      </div>
    </motion.div>
  );
}
