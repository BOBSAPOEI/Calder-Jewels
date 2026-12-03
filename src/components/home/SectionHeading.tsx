"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  action,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "center" | "left";
  action?: { label: string; href: string };
  light?: boolean;
}) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: luxuryEase }}
      className={`mb-12 flex flex-col gap-4 ${
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={centered ? "flex flex-col items-center" : ""}>
        {eyebrow && (
          <p className={`eyebrow ${light ? "!text-white/70" : ""}`}>{eyebrow}</p>
        )}
        <h2
          className={`mt-3 font-display text-4xl font-light leading-tight sm:text-5xl ${
            light ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h2>
        {body && (
          <p className={`mt-4 max-w-xl text-sm leading-relaxed ${light ? "text-white/70" : "text-muted"}`}>
            {body}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={`link-underline shrink-0 text-[11px] font-semibold uppercase tracking-[0.22em] ${
            light ? "text-white" : "text-foreground"
          } ${centered ? "mt-2" : ""}`}
        >
          {action.label}
        </Link>
      )}
    </motion.div>
  );
}
