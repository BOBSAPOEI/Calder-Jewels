"use client";

import { motion } from "framer-motion";

const STEPS = ["Alamat", "Pengiriman", "Pembayaran"];

export default function CheckoutStepper({ step }: { step: number }) {
  return (
    <div className="flex items-center">
      {STEPS.map((label, i) => {
        const index = i + 1;
        const active = index === step;
        const done = index < step;
        return (
          <div key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`relative flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-colors duration-300 ${
                  done || active
                    ? "bg-foreground text-background"
                    : "border border-foreground/20 text-foreground/50"
                }`}
              >
                {done ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index
                )}
              </div>
              <span
                className={`whitespace-nowrap text-[11px] uppercase tracking-wide ${
                  active ? "text-foreground" : "text-muted"
                }`}
              >
                {label}
              </span>
            </div>
            {index < STEPS.length && (
              <div className="mx-2 h-px flex-1 bg-foreground/10 sm:mx-4">
                <motion.div
                  className="h-px bg-gold"
                  initial={false}
                  animate={{ width: done ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
