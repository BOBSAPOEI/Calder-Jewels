"use client";

import { motion } from "framer-motion";
import { luxuryEase } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: luxuryEase }}
    >
      {children}
    </motion.div>
  );
}
