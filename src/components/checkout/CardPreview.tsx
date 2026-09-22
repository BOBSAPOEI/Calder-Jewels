"use client";

import { motion } from "framer-motion";

function detectBrand(digits: string) {
  if (digits.startsWith("4")) return "VISA";
  if (/^5[1-5]/.test(digits)) return "MASTERCARD";
  if (/^3[47]/.test(digits)) return "AMEX";
  return "CARD";
}

export default function CardPreview({
  number,
  name,
  expiry,
  cvv,
  flipped,
}: {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
  flipped: boolean;
}) {
  const digits = number.replace(/\s/g, "");
  const grouped = (digits.padEnd(16, "•").match(/.{1,4}/g) ?? []).join("  ");
  const brand = detectBrand(digits);

  return (
    <div className="mx-auto w-full max-w-sm" style={{ perspective: 1200 }}>
      <motion.div
        className="relative h-52 w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#1c1812] via-[#2c2517] to-[#14110d] p-6 text-[#e9dcc0] shadow-xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex items-center justify-between">
            <div className="h-8 w-11 rounded-md bg-gradient-to-br from-gold to-gold-soft/70" />
            <span className="text-sm font-semibold tracking-wide">{brand}</span>
          </div>
          <p className="font-mono text-xl tracking-[0.15em]">{grouped}</p>
          <div className="flex items-end justify-between text-xs">
            <div>
              <p className="text-[10px] uppercase tracking-wide text-[#e9dcc0]/50">
                Pemegang Kartu
              </p>
              <p className="mt-0.5 uppercase tracking-wide">
                {name || "NAMA SESUAI KARTU"}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wide text-[#e9dcc0]/50">
                Berlaku Hingga
              </p>
              <p className="mt-0.5">{expiry || "MM/YY"}</p>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#1c1812] via-[#2c2517] to-[#14110d] shadow-xl"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="mt-6 h-10 w-full bg-black/60" />
          <div className="mt-6 flex justify-end px-6">
            <div className="flex h-9 w-16 items-center justify-end rounded bg-[#e9dcc0]/90 px-3 font-mono text-sm text-[#1c1812]">
              {cvv || "•••"}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
