"use client";

import { motion } from "framer-motion";
import RobotModel from "./RobotModel";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[var(--page-bg)] px-5 py-20 text-[var(--text)] transition-colors duration-300 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">
            Contact
          </p>

          <h2 className="text-center text-4xl font-bold leading-tight sm:text-5xl lg:text-left lg:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-cyan-600 dark:text-cyan-400">amazing</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-center text-base leading-7 text-[var(--muted)] sm:text-lg lg:mx-0 lg:text-left">
            Have a project idea, collaboration, or just want to say hello?
            Send me a message and let&apos;s create something useful together.
          </p>

          <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row lg:items-start">
            <a
              href="mailto:jaikishansaharan@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 hover:border-cyan-500/50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10 text-2xl">
                📧
              </span>
              <span>
                <span className="block text-sm text-[var(--muted)]">Email</span>
                <span className="mt-1 block font-medium text-[var(--text)]">
                  jaikishansaharan@gmail.com
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/10 text-2xl">
                📍
              </span>
              <span>
                <span className="block text-sm text-[var(--muted)]">Location</span>
                <span className="mt-1 block font-medium text-[var(--text)]">
                  India
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl">
          <div className="relative h-[500px] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-xl shadow-slate-900/5 sm:h-[580px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/[0.06] via-transparent to-purple-500/[0.06]"
            />

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-4 top-5 z-20 max-w-[210px] rounded-2xl border border-pink-400/30 bg-[var(--page-bg)]/90 p-4 text-sm leading-6 text-[var(--text)] shadow-lg sm:left-6 sm:top-7"
            >
              Oye TinCan! 👀
              <br />
              Kaam kar na dhang se, warna scrap kar dungi! 😤
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-5 z-20 max-w-[190px] rounded-2xl border border-cyan-500/30 bg-[var(--page-bg)]/90 p-4 text-sm leading-6 text-[var(--text)] shadow-lg sm:right-6 sm:top-7"
            >
              Hey Human! 👋
              <br />
              Choose an option below to contact me.
            </motion.div>

            <img
              src="/girl.png"
              alt="Illustration of a character"
              className="absolute bottom-20 left-0 z-10 h-44 w-44 object-contain sm:bottom-24 sm:h-60 sm:w-60"
            />

            <div className="absolute right-0 top-24 h-[300px] w-[300px] sm:top-20 sm:h-[420px] sm:w-[420px]">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl sm:h-72 sm:w-72"
              />
              <RobotModel />
            </div>

            <div className="absolute bottom-24 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Available to connect
            </div>

            <div className="absolute bottom-5 left-1/2 z-30 flex w-[92%] -translate-x-1/2 flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                href="tel:+919881900876"
                className="rounded-xl bg-cyan-500 px-7 py-3 text-center font-bold text-slate-950 hover:bg-cyan-400"
              >
                📞 Call me
              </a>

              <a
                href="https://wa.me/919881900876?text=Hi%20Jaykishan,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-500 px-7 py-3 text-center font-bold text-white hover:bg-green-400"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}