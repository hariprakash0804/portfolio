"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          label="Certifications"
          title="Credentials & awards"
          description="Professional certifications and recognitions."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {certifications.map((cert) => (
            <motion.div
              key={`${cert.title}-${cert.issuer}`}
              variants={fadeUp}
              whileHover={{ scale: 1.02, y: -3 }}
              className="glow-card group relative overflow-hidden flex items-start gap-4 rounded-xl p-5"
            >
              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute -inset-full top-0 h-full w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                  style={{ animation: "shimmer 2s infinite" }} />
              </div>

              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-500/10 text-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.12)] transition-all group-hover:scale-110 group-hover:border-amber-400/40">
                <Award size={20} />
              </div>
              <div className="relative flex-1">
                <div className="text-sm font-semibold text-foreground leading-snug">
                  {cert.title}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-muted">{cert.issuer}</span>
                  <span className="inline-block rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                    {cert.year}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
