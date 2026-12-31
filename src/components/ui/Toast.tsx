"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          onClick={onClose}
          className="fixed bottom-20 sm:bottom-8 left-1/2 z-[9999] flex -translate-x-1/2 items-center gap-3 rounded-full border border-accent/40 bg-[#0D0D14]/90 px-4 sm:px-6 py-3 font-mono text-xs font-semibold text-accent backdrop-blur-xl shadow-[0_10px_30px_rgba(var(--accent-rgb),0.25)] cursor-pointer max-w-[90vw]"
        >
          <CheckCircle2 size={18} className="text-accent shrink-0" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
