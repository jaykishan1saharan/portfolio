"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SectionDivider() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center overflow-hidden bg-[var(--page-bg)] py-10"
    >
      <div className="h-px w-1/3 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.2, 1],
                opacity: [0.65, 1, 0.65],
              }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="relative mx-4 h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_18px_rgba(6,182,212,0.55)]"
      />

      <div className="h-px w-1/3 bg-gradient-to-r from-transparent via-purple-500/35 to-transparent" />
    </div>
  );
}