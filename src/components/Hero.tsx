"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

const SLIDES = [
  {
    eyebrow: "Koleksi Eternal",
    title: "Janji yang\nberkilau selamanya",
    body: "Cincin solitaire dan halo, dipasang tangan di bengkel kami di Surabaya.",
    cta: { label: "Temukan Eternal", href: "/collections/eternal" },
    secondary: { label: "Cincin lamaran", href: "/products?category=Cincin" },
    image: "/images/products/ring-solitaire-vertical.jpeg",
    position: "object-center",
    theme: "dark" as const,
  },
  {
    eyebrow: "Musim Perayaan",
    title: "Hadiah yang\ndiingat lama",
    body: "Dibungkus dalam kotak Calder, lengkap dengan kartu ucapan tulisan tangan.",
    cta: { label: "Panduan Hadiah", href: "/gifts" },
    secondary: { label: "Set kalung & anting", href: "/gifts?occasion=anniversary" },
    image: "/images/products/set-snowflake-necklace-earrings.jpeg",
    position: "object-center",
    theme: "dark" as const,
  },
  {
    eyebrow: "Koleksi Brilliance",
    title: "Untuk malam\nyang ingin diingat",
    body: "Gelang tennis dan hoop pavé — dipoles berulang sampai menyala di bawah lampu.",
    cta: { label: "Lihat Brilliance", href: "/collections/brilliance" },
    secondary: { label: "Semua gelang", href: "/products?category=Gelang" },
    image: "/images/products/bracelet-diamond-solitaire.jpeg",
    position: "object-center",
    theme: "dark" as const,
  },
];

const DURATION = 7000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => setIndex((i + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  const slide = SLIDES[index];

  return (
    <section
      className="relative h-[calc(100svh-7.5rem)] min-h-[560px] overflow-hidden bg-foreground lg:h-[calc(100svh-9.5rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: luxuryEase }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: DURATION / 1000 + 1.5, ease: "linear" }}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className={`object-cover ${slide.position}`}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/5" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="max-w-xl text-white"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
              exit: { opacity: 0, transition: { duration: 0.35 } },
            }}
          >
            <motion.p
              variants={item}
              className="text-[11px] uppercase tracking-[0.4em] text-white/80"
            >
              {slide.eyebrow}
            </motion.p>
            <motion.h1
              variants={item}
              className="mt-5 whitespace-pre-line font-display text-5xl font-light leading-[1.02] sm:text-6xl lg:text-[5.5rem]"
            >
              {slide.title}
            </motion.h1>
            <motion.p variants={item} className="mt-6 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              {slide.body}
            </motion.p>
            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-6">
              <Link href={slide.cta.href} className="btn-light">
                {slide.cta.label}
              </Link>
              <Link
                href={slide.secondary.href}
                className="link-underline text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
              >
                {slide.secondary.label}
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-8 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-6 lg:px-8">
          <div className="flex flex-1 gap-3 sm:max-w-md">
            {SLIDES.map((s, i) => (
              <button
                key={s.eyebrow}
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
                aria-current={i === index}
                className="group flex-1 text-left"
              >
                <span className="hidden pb-2 text-[10px] uppercase tracking-[0.25em] text-white/60 transition-colors group-hover:text-white sm:block">
                  0{i + 1} · {s.eyebrow}
                </span>
                <span className="relative block h-px w-full overflow-hidden bg-white/30">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-y-0 left-0 bg-white"
                      initial={{ width: paused ? "100%" : "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }}
                    />
                  )}
                  {i < index && <span className="absolute inset-0 bg-white/70" />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <ArrowButton dir={-1} onClick={() => go(index - 1)} />
            <ArrowButton dir={1} onClick={() => go(index + 1)} />
          </div>
        </div>
      </div>
    </section>
  );
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: luxuryEase } },
};

function ArrowButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === 1 ? "Slide berikutnya" : "Slide sebelumnya"}
      className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition-colors hover:bg-white hover:text-foreground"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d={dir === 1 ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6"} />
      </svg>
    </button>
  );
}
