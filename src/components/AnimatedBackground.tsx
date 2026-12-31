"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural grid with radial mask */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-60"
        style={{
          maskImage: "radial-gradient(ellipse 75% 60% at 50% 30%, black 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 60% at 50% 30%, black 20%, transparent 100%)",
        }}
      />

      {/* Floating aurora blobs */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-32 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[100px]"
      />
      <motion.div
        animate={{
          x: [0, -40, 50, 0],
          y: [0, 30, -50, 0],
          scale: [1.1, 0.9, 1.2, 1.1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-2/3 -right-32 h-[400px] w-[400px] rounded-full bg-accent-secondary/[0.04] blur-[100px]"
      />
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 30, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/3 h-[300px] w-[300px] rounded-full bg-purple-500/[0.03] blur-[80px]"
      />
    </div>
  );
}
