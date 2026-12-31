"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { timeline } from "@/data/portfolio";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

const typeConfig: Record<string, { color: string; bg: string; label: string }> = {
  education: { color: "text-indigo-400", bg: "bg-indigo-400", label: "🎓" },
  work: { color: "text-accent", bg: "bg-accent", label: "💼" },
  achievement: { color: "text-accent", bg: "bg-accent", label: "🏆" },
  certification: { color: "text-indigo-400", bg: "bg-indigo-400", label: "📜" },
  paper: { color: "text-accent", bg: "bg-accent", label: "📄" },
};

const filterTabs = [
  { id: "all", label: "All Milestones" },
  { id: "work", label: "Work Experience" },
  { id: "education", label: "Education" },
  { id: "achievement", label: "Achievements" },
  { id: "paper", label: "Papers" },
];

export function Timeline() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTimeline =
    activeFilter === "all"
      ? timeline
      : timeline.filter((item) => item.type === activeFilter);

  return (
    <section id="timeline" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          label="JOURNEY"
          title="How I Got Here"
          description="A chronological timeline of milestones, achievements, education, and contributions."
          align="center"
        />

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                "relative rounded-full px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer magnetic",
                activeFilter === tab.id
                  ? "text-[#050508]"
                  : "border border-white/10 bg-white/5 text-gray-400 hover:border-accent/50 hover:text-white"
              )}
            >
              {activeFilter === tab.id && (
                <motion.span
                  layoutId="timeline-filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent to-accent-secondary shadow-[0_0_20px_rgba(var(--accent-rgb),0.35)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </motion.div>

        <div className="relative mt-16">
          {/* Timeline central spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-6 h-full w-[2px] origin-top bg-gradient-to-b from-accent via-accent-secondary to-accent/20 md:left-1/2 md:-translate-x-px"
          />

          <AnimatePresence mode="popLayout">
            {filteredTimeline.map((event, i) => {
              const config = typeConfig[event.type] || typeConfig.education;
              const isRight = i % 2 === 0;

            return (
              <motion.div
                key={`${event.title}-${event.date}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                className={`relative mb-10 flex flex-col md:flex-row ${
                  isRight ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden w-1/2 md:block" />

                <div
                  className={`w-full pl-16 md:w-1/2 md:pl-0 ${
                    isRight ? "md:pr-10 md:text-right" : "md:pl-10"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="glow-card rounded-xl border border-white/10 bg-[#0D0D14] p-5 shadow-lg"
                  >
                    <div className={`flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold ${config.color} ${isRight ? "md:justify-end" : ""}`}>
                      <span>{config.label}</span>
                      {event.date}
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white">{event.title}</h3>
                    <p className="mt-1 text-xs text-gray-400 font-mono">{event.subtitle}</p>
                  </motion.div>
                </div>

                {/* Spine Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                  className="absolute top-5 left-6 flex -translate-x-1/2 items-center justify-center md:left-1/2"
                >
                  <span className="absolute h-6 w-6 rounded-full bg-amber-500/20" />
                  <span className="relative h-3 w-3 rounded-full bg-amber-500 shadow-md shadow-amber-500/50" />
                </motion.div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
