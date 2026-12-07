"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaReact,
  FaJava,
  FaDocker,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiFirebase,
  SiBlender,
  SiFigma,
  SiJavascript,
  SiCplusplus,
} from "react-icons/si";
import ThreeModel from "./ThreeModel";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/jaykishan1saharan",
    Icon: FaGithub,
    className: "text-[var(--text)]",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jaikishan-saharan-a67485327",
    Icon: FaLinkedin,
    className: "text-[#0A66C2]",
  },
  {
    label: "Twitter",
    href: "https://x.com/JaykishanS2903",
    Icon: FaTwitter,
    className: "text-[#1DA1F2]",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/jaykishansaharan/?hl=en",
    Icon: FaInstagram,
    className: "text-pink-500",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/manish.saharan.754703",
    Icon: FaFacebook,
    className: "text-[#1877F2]",
  },
];

const orbitIcons = [
  { Icon: FaReact, className: "left-1/2 top-0 -translate-x-1/2 text-cyan-400" },
  { Icon: SiCplusplus, className: "bottom-0 left-1/2 -translate-x-1/2 text-blue-500" },
  { Icon: SiTailwindcss, className: "left-0 top-1/2 -translate-y-1/2 text-cyan-500" },
  { Icon: FaDocker, className: "right-0 top-1/2 -translate-y-1/2 text-blue-500" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--page-bg)] px-6 pb-20 pt-28 text-[var(--text)] transition-colors duration-300 lg:flex-row lg:justify-between lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/4 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-2xl text-center lg:text-left"
      >
        <p className="mb-3 flex items-center justify-center gap-2 text-lg font-medium text-emerald-500 lg:justify-start">
          <span className="wave text-2xl" aria-hidden="true">👋</span>
          Hello, I&apos;m
        </p>

        <h1 className="text-[var(--hero-name)] text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
          Jaykishan Saharan
        </h1>

        <h2 className="mt-4 text-xl font-semibold text-cyan-600 dark:text-cyan-400 sm:text-2xl">
          <Typewriter
            words={[
              "Full Stack Developer",
              "React Developer",
              "Tech Enthusiast",
            ]}
            loop
            cursor
          />
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg lg:mx-0">
          I build modern, interactive web applications with thoughtful design
          and useful experiences.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
          <a
            href="#contact"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
          >
            Contact me
          </a>

          <a
            href="#projects"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-semibold text-[var(--text)] hover:-translate-y-0.5 hover:border-cyan-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
          >
            View projects
          </a>
        </div>

        <div className="mt-7 flex justify-center gap-5 lg:justify-start">
          {socialLinks.map(({ label, href, Icon, className }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`${className} text-2xl transition hover:-translate-y-1 hover:scale-110`}
            >
              <Icon />
            </a>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-4 lg:justify-start">
          {[
            { value: "10+", label: "Projects" },
            { value: "5+", label: "Technologies" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="min-w-32 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-sm"
            >
              <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="relative z-10 mt-14 flex h-[420px] w-full max-w-[560px] items-center justify-center sm:h-[560px] lg:mt-0">
        <div
          aria-hidden="true"
          className="absolute h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl sm:h-80 sm:w-80"
        />

        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
          className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-cyan-500/30 sm:h-[460px] sm:w-[460px]"
        >
          {orbitIcons.map(({ Icon, className }, index) => (
            <span
              key={index}
              className={`absolute text-3xl sm:text-4xl ${className}`}
            >
              <Icon />
            </span>
          ))}
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 55, ease: "linear" }}
          className="absolute h-[380px] w-[380px] rounded-full border border-dashed border-purple-500/20 sm:h-[540px] sm:w-[540px]"
        >
          <span className="absolute right-8 top-10 text-3xl text-yellow-500">
            <FaPython />
          </span>
          <span className="absolute bottom-8 left-12 text-3xl text-orange-500">
            <FaJava />
          </span>
          <span className="absolute bottom-12 right-14 text-3xl text-pink-500">
            <SiFigma />
          </span>
          <span className="absolute left-8 top-20 text-3xl text-green-500">
            <SiMongodb />
          </span>
          <span className="absolute right-1/2 top-0 text-3xl text-cyan-500">
            <SiNextdotjs />
          </span>
          <span className="absolute bottom-1/2 right-0 text-3xl text-amber-500">
            <SiJavascript />
          </span>
          <span className="absolute left-1/2 top-2 text-3xl text-orange-500">
            <SiBlender />
          </span>
          <span className="absolute bottom-0 left-1/3 text-3xl text-cyan-500">
            <SiFirebase />
          </span>
        </motion.div>

        <div className="relative z-10 h-[270px] w-[300px] sm:h-[400px] sm:w-[430px]">
          <ThreeModel />
        </div>

        <div className="absolute bottom-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] shadow-md">
          🚀 Available for work
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-sm text-[var(--muted)] sm:block"
      >
        ↓ Scroll to explore
      </a>
    </section>
  );
}