"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "./ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SpotlightCard } from "./ui/SpotlightCard";
import { BrandIcon } from "./icons/TechIcons";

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
        <span className="font-mono text-xs font-medium text-gray-300 group-hover:text-accent transition-colors flex items-center gap-1.5">
          <BrandIcon name={name} size={14} />
          {name}
        </span>
        <span className="text-accent font-mono text-xs font-semibold">
          <AnimatedPercent level={level} />
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5 border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary"
        >
          <div className="absolute inset-0 rounded-full bg-accent blur-xs opacity-40" />
        </motion.div>
      </div>
    </div>
  );
}

const categoryIcons: Record<string, string> = {
  Frontend: "⚡",
  Backend: "⚙️",
  DevOps: "🚀",
  "Cloud & DevOps": "☁️",
  "Mobile Development": "📱",
  "IoT & Embedded": "🔌",
  Design: "✨",
  Tools: "🛠️",
};

export function Skills() {
  const marqueeRows = [
    ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "shadcn/ui"],
    ["React Native", "Expo", "Node.js", "tRPC", "FastAPI", "Python", "Socket.io", "BullMQ"],
    ["Prisma ORM", "MySQL", "Redis", "MinIO", "Meilisearch", "RAG", "LangChain", "Docker"],
  ];

  return (
    <section id="skills" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="ARSENAL"
          title="Tools I Think In"
          description="Proficiency across the full stack — from design to scalable cloud systems."
          align="center"
        />

        {/* Infinite Horizontal Marquee Rows */}
        <div className="mt-12 space-y-4">
          {marqueeRows.map((row, rowIndex) => {
            const isReverse = rowIndex % 2 === 1;
            const duplicated = [...row, ...row, ...row, ...row];
            return (
              <div
                key={rowIndex}
                className="group relative flex overflow-hidden whitespace-nowrap mask-gradient"
              >
                <div
                  className="flex gap-3 py-1"
                  style={{
                    animation: `${isReverse ? "marquee-reverse" : "marquee"} 35s linear infinite`,
                  }}
                >
                  {duplicated.map((item, i) => (
                    <div
                      key={`${item}-${i}`}
                      className="magnetic inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0D0D14] px-4 font-mono text-xs font-medium text-gray-300 transition-all duration-300 hover:border-accent/50 hover:bg-accent/10 hover:text-accent md:hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(var(--accent-rgb),0.2)]"
                    >
                      <BrandIcon name={item} size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Categorized Proficiency Cards */}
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
              whileHover={{ y: -6 }}
            >
              <SpotlightCard className="p-6 h-full">
                <h3 className="mb-6 flex items-center gap-2 font-display text-base font-bold uppercase tracking-wider text-accent">
                  <span className="text-lg">{categoryIcons[category.category] || "📦"}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {category.category}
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
