"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { personal } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 px-6 py-12 bg-[#050508]">
      {/* Animated gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-gray-500 uppercase tracking-wider"
        >
          {personal.name.short} © {year} • All rights reserved
        </motion.div>

        {/* Footer Quick Nav Links */}
        <div className="flex flex-wrap justify-center gap-4 font-mono text-xs text-gray-400">
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <span className="text-white/15">•</span>
          <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
          <span className="text-white/15">•</span>
          <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
          <span className="text-white/15">•</span>
          <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
          <span className="text-white/15">•</span>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>

        <motion.a
          href="#hero"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="magnetic group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent transition-all hover:border-accent/40 hover:bg-accent/10"
        >
          <span>Back to top</span>
          <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
        </motion.a>
      </div>
    </footer>
  );
}
