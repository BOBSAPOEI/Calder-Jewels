"use client";

import { motion } from "framer-motion";

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.25 + (i % 3) * 11) % 100}%`,
  size: 2 + (i % 4),
  duration: 10 + (i % 5) * 2.5,
  delay: (i % 8) * 0.9,
}));

export default function FloatingParticles({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold"
          style={{ left: p.left, width: p.size, height: p.size, bottom: "-4%" }}
          animate={{ y: ["0vh", "-105vh"], opacity: [0, 0.7, 0.7, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
