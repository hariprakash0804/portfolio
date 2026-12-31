"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SpotlightCard } from "./ui/SpotlightCard";

function AnimatedPercent({ level }: { level: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      if (current >= level) {
        setCount(level);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [isInView, level]);

  return <span ref={ref} className="tabular-nums">{count}%</span>;
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="group">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="text-accent font-mono">
          <AnimatedPercent level={level} />
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full border border-white/[0.05] bg-white/[0.04] p-[1px]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative h-full rounded-full bg-gradient-to-r from-accent via-cyan-400 to-accent-secondary shadow-[0_0_12px_rgba(6,182,212,0.45)]"
        >
          {/* Subtle top sheen */}
          <div className="absolute inset-x-0 top-0 h-[1px] rounded-full bg-white/40" />
        </motion.div>
      </div>
    </div>
  );
}

const categoryIcons: Record<string, string> = {
  Frontend: "🎨",
  Backend: "⚙️",
  DevOps: "🚀",
  "Cloud & DevOps": "☁️",
  "Mobile Development": "📱",
  "IoT & Embedded": "🔌",
  Design: "✨",
  Tools: "🛠️",
};

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="Skills"
          title="Technologies I work with"
          description="Proficiency across the full stack — from design to deployment."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map((category) => (
            <motion.div
              key={category.category}
              variants={fadeUp}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard className="p-6 h-full">
                <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-lg">
                    {categoryIcons[category.category] || "📦"}
                  </span>
                  <span>{category.category}</span>
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <SkillBar key={skill.name} {...skill} />
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
