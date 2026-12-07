"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Skill = {
  name: string;
  topics: string[];
  description: string;
} | null;

type Props = {
  skill: Skill;
  onClose: () => void;
};

export default function SkillModal({ skill, onClose }: Props) {
  useEffect(() => {
    if (!skill) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [skill, onClose]);

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                  Skill topics
                </p>
                <h2 id="skill-modal-title" className="mt-2 text-2xl font-bold">
                  {skill.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close skill details"
                className="rounded-lg px-3 py-2 text-[var(--muted)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)]"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 leading-7 text-[var(--muted)]">
              {skill.description}
            </p>

            <ul className="mt-6 space-y-3">
              {skill.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3"
                >
                  <span className="mr-2 text-cyan-600 dark:text-cyan-400">
                    ✓
                  </span>
                  {topic}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}