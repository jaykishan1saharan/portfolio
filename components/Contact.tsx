"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import RobotModel from "./RobotModel";

export default function Contact() {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateScreenSize = () => setShow3D(mediaQuery.matches);

    updateScreenSize();
    mediaQuery.addEventListener("change", updateScreenSize);

    return () => mediaQuery.removeEventListener("change", updateScreenSize);
  }, []);

  return (
    <section
      id="contact"
      className="relative isolate min-h-0 overflow-hidden bg-[var(--page-bg)] px-5 pt-10 pb-16 text-[var(--text)] transition-colors duration-300 sm:px-8 sm:pt-12 sm:pb-20 lg:flex lg:items-center lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400 lg:text-left">
            Contact
          </p>

          <h2 className="text-center text-4xl font-bold leading-tight sm:text-5xl lg:text-left lg:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-[var(--accent)]">amazing</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-center text-base leading-7 text-[var(--muted)] sm:text-lg lg:mx-0 lg:text-left">
            Have a project idea, collaboration, or just want to say hello?
            Send me a message and let&apos;s create something useful together.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="mailto:jaikishansaharan@gmail.com"
              className="flex w-full items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 hover:border-cyan-500/50 sm:w-auto"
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

            <div className="flex w-full items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:w-auto">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-500/10 text-2xl">
                📍
              </span>
              <span>
                <span className="block text-sm text-[var(--muted)]">
                  Location
                </span>
                <span className="mt-1 block font-medium text-[var(--text)]">
                  India
                </span>
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:justify-start">
            <a
              href="tel:+919881900876"
              className="rounded-xl bg-cyan-500 px-6 py-3 text-center font-bold text-slate-950 hover:bg-cyan-400"
            >
              📞 Call me
            </a>

            <a
              href="https://wa.me/919881900876?text=Hi%20Jaykishan,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-green-500 px-6 py-3 text-center font-bold text-white hover:bg-green-400"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        {show3D && (
          <div className="relative mx-auto w-full max-w-2xl">
            <div className="relative h-[560px] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-xl shadow-slate-900/5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/[0.06] via-transparent to-purple-500/[0.06]"
              />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-5 top-6 z-20 max-w-[220px] rounded-2xl border border-pink-400/30 bg-[var(--page-bg)]/90 p-4 text-sm leading-6 text-[var(--text)] shadow-lg"
              >
                Oye TinCan! 👀
                <br />
                Kaam kar na dhang se, warna scrap kar dungi! 😤
              </motion.div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-5 top-6 z-20 max-w-[200px] rounded-2xl border border-cyan-500/30 bg-[var(--page-bg)]/90 p-4 text-sm leading-6 text-[var(--text)] shadow-lg"
              >
                Hey Human! 👋
                <br />
                Choose an option below to contact me.
              </motion.div>

              <img
                src="/girl.png"
                alt="Illustration of a character"
                className="absolute bottom-20 left-2 z-10 h-48 w-48 object-contain lg:h-64 lg:w-64"
              />

              <div className="absolute right-0 top-24 h-[340px] w-[340px] lg:h-[420px] lg:w-[420px]">
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl"
                />
                <RobotModel />
              </div>

              <div className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Available to connect
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}