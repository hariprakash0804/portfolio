"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { navLinks, personal } from "@/data/portfolio";
import { sound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type ThemeMode = "amber" | "cyan" | "emerald" | "violet";

const themeOptions: { id: ThemeMode; color: string }[] = [
  { id: "amber", color: "bg-amber-400" },
  { id: "cyan", color: "bg-cyan-400" },
  { id: "emerald", color: "bg-emerald-400" },
  { id: "violet", color: "bg-purple-400" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [theme, setTheme] = useState<ThemeMode>("amber");
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    sound.setEnabled(nextState);
    if (nextState) sound.playSuccess();
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 right-0 left-0 z-50 h-[72px] transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.07] bg-[#050508]/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            : "bg-transparent",
        )}
      >
        {/* Animated bottom glow line */}
        {scrolled && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent"
          />
        )}

        <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo with splitting letters on hover */}
          <a
            href="#"
            className="group flex items-center gap-0.5 font-mono text-xl font-bold tracking-tight text-accent magnetic"
          >
            {personal.name.short.split("").map((letter, idx) => (
              <motion.span
                key={idx}
                whileHover={{ y: idx % 2 === 0 ? -4 : 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={cn(
                  "inline-block transition-colors",
                  idx === 0 ? "text-accent" : idx === 1 ? "text-accent/85" : "text-foreground"
                )}
              >
                {letter}
              </motion.span>
            ))}
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "group relative font-mono text-[12px] font-medium uppercase tracking-[0.15em] transition-colors duration-300 magnetic py-1.5",
                      isActive ? "text-accent" : "text-gray-400 hover:text-white"
                    )}
                  >
                    {link.label}
                    {/* Hover text glow & underline */}
                    <span className="absolute inset-0 py-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:[text-shadow:0_0_20px_rgba(var(--accent-rgb),0.55)]">
                      {link.label}
                    </span>
                    <motion.span
                      className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent to-accent-secondary"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Theme Accent Switcher & Sound Toggle */}
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex">
            {themeOptions.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  sound.playClick();
                }}
                className={cn(
                  "h-3.5 w-3.5 rounded-full transition-transform hover:scale-125 cursor-pointer",
                  t.color,
                  theme === t.id ? "scale-125 ring-2 ring-white/60" : "opacity-60 hover:opacity-100"
                )}
                title={`Theme: ${t.id}`}
                aria-label={`Switch theme to ${t.id}`}
              />
            ))}

            <span className="h-3 w-px bg-white/15" />

            <button
              onClick={toggleSound}
              className="flex items-center text-gray-400 hover:text-accent transition-colors cursor-pointer"
              title={soundEnabled ? "Mute audio effects" : "Enable sci-fi audio effects"}
              aria-label="Toggle sound effects"
            >
              {soundEnabled ? <Volume2 size={15} className="text-accent" /> : <VolumeX size={15} />}
            </button>
          </div>

          {/* CTA Button with Liquid Fill */}
          <a
            href="#contact"
            className="group magnetic relative hidden overflow-hidden rounded-full border border-accent px-6 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent transition-colors duration-500 hover:text-[#050508] hover:shadow-[0_0_24px_rgba(var(--accent-rgb),0.3)] md:inline-block"
          >
            <span className="absolute inset-0 z-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100" />
            <span className="relative z-10">Let&apos;s Build</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2.5 text-foreground md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} className="text-accent" /> : <Menu size={24} className="text-gray-300" />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#050508]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-5 pt-16 px-6 overflow-y-auto">
              {/* Mobile Theme & Sound Bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md mb-2"
              >
                {themeOptions.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id);
                      sound.playClick();
                    }}
                    className={cn(
                      "h-4 w-4 rounded-full transition-transform cursor-pointer",
                      t.color,
                      theme === t.id ? "scale-125 ring-2 ring-white/60" : "opacity-60"
                    )}
                    aria-label={`Switch theme to ${t.id}`}
                  />
                ))}
                <span className="h-4 w-px bg-white/15" />
                <button
                  onClick={toggleSound}
                  className="flex items-center text-gray-300 hover:text-accent"
                  aria-label="Toggle sound"
                >
                  {soundEnabled ? <Volume2 size={18} className="text-accent" /> : <VolumeX size={18} />}
                </button>
              </motion.div>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-mono text-xl font-bold uppercase tracking-widest transition-colors py-2",
                    activeSection === link.href.slice(1) ? "text-accent" : "text-gray-300 hover:text-accent"
                  )}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                onClick={() => setMobileOpen(false)}
                className="mt-6 rounded-full border border-accent bg-accent/10 px-8 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-accent"
              >
                Let&apos;s Build
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
