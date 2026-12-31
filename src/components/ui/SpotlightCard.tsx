"use client";

import { MouseEvent, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent) {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#11111e]/90 to-[#090911]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_32px_-16px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 hover:border-accent/40 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_32px_rgba(var(--accent-rgb),0.14)]",
        className
      )}
    >
      {/* Subtle top specular hairline */}
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-60 transition-opacity duration-300 group-hover:via-accent/50 group-hover:opacity-100" />

      {/* Spotlight glow effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              320px circle at ${mouseX}px ${mouseY}px,
              rgba(var(--accent-rgb), 0.14),
              transparent 75%
            )
          `,
        }}
      />

      {/* Dynamic border highlighting masked to 1px border */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl p-[1px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              190px circle at ${mouseX}px ${mouseY}px,
              rgba(var(--accent-rgb), 0.6),
              rgba(var(--accent-secondary-rgb), 0.4),
              transparent 70%
            )
          `,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
