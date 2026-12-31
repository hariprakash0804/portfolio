"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Education() {
  return (
    <section id="education" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          label="Education"
          title="Academic background"
          description="Formal education and continuous learning."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 space-y-6"
        >
          {education.map((item, index) => {
            const isOngoing = item.year.includes("Present");
            return (
              <motion.div
                key={item.degree}
                variants={fadeUp}
                whileHover={{ x: 8 }}
                className="glow-card group flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-2xl p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-gradient-to-br from-accent/15 to-accent-secondary/10 text-accent shadow-[0_0_20px_rgba(6,182,212,0.12)] transition-all group-hover:scale-110 group-hover:border-accent/40">
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileInView={{ rotate: [0, -10, 10, -5, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                  >
                    <GraduationCap size={26} />
                  </motion.div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-foreground">{item.degree}</h3>
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${
                      isOngoing
                        ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-400"
                        : "border-white/10 bg-white/[0.04] text-muted"
                    }`}>
                      {isOngoing && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      {isOngoing ? "Ongoing" : item.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{item.school}</p>
                  <p className="mt-2 text-sm text-muted">{item.note}</p>
                  {/* Progress bar for ongoing */}
                  {isOngoing && (
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full border border-white/5 bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "70%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.3 }}
                        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
