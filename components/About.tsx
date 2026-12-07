"use client";

import { motion } from "framer-motion";

const storyCards = [
  {
    icon: "🚀",
    title: "Coding journey",
    text: "Started with web development fundamentals and gradually explored React, Next.js, animations, and modern UI design.",
  },
  {
    icon: "⚡",
    title: "Currently learning",
    text: "Exploring full-stack development, Three.js, AI integrations, and advanced frontend techniques.",
  },
  {
    icon: "🌌",
    title: "Goals",
    text: "I want to create digital experiences that combine technology, creativity, and thoughtful design.",
  },
  {
    icon: "🎮",
    title: "Outside the code",
    text: "I enjoy futuristic interfaces, gaming aesthetics, music while coding, and experimenting with new technology.",
  },
];

const journey = [
  {
    year: "2024",
    title: "Started coding",
    text: "Began learning web development fundamentals and programming basics.",
  },
  {
    year: "2025",
    title: "Learned React and UI design",
    text: "Started building modern interfaces with React, animation, and interactive design.",
  },
  {
    year: "2025",
    title: "Built modern projects",
    text: "Created interactive projects with animation and 3D integrations.",
  },
  {
    year: "2026",
    title: "Exploring AI and 3D",
    text: "Experimenting with AI tools, Three.js, and immersive web experiences.",
  },
];

const stacks = [
  {
    title: "Frontend",
    color: "cyan",
    technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    color: "violet",
    technologies: ["Node.js", "Firebase", "MongoDB", "Express"],
  },
  {
    title: "Languages",
    color: "rose",
    technologies: ["JavaScript", "Java", "Python", "C++"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[var(--page-bg)] px-5 pt-14 pb-12 text-[var(--text)] transition-colors duration-300 sm:px-8 sm:pt-16 sm:pb-14 lg:px-12 lg:pt-20 lg:pb-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-20"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">
            A little about me
          </p>
          <h2 className="text-4xl font-bold sm:text-5xl">
            About <span className="rgb-text">Me</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--muted)] sm:text-lg">
            Passionate about building modern web experiences with animation,
            3D visuals, and useful technology.
          </p>
        </motion.header>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h3 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Turning ideas into{" "}
              <span className="text-cyan-600 dark:text-cyan-400">
                interactive
              </span>{" "}
              digital experiences
            </h3>

            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
              I enjoy creating modern web applications with clean interfaces,
              smooth interactions, and distinctive visual design. I’m currently
              exploring full-stack development, 3D web experiences, and AI
              integrations.
            </p>

            <p className="mt-4 leading-7 text-[var(--muted)]">
              My goal is to build projects that are functional, visually
              engaging, and memorable for the people who use them.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:-translate-y-0.5 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
            >
              Contact me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            <img
              src="/profile.jpg"
              alt="Jaykishan Saharan"
              className="mx-auto h-44 w-44 rounded-full border-4 border-cyan-500 object-cover shadow-lg shadow-cyan-500/20 sm:h-52 sm:w-52"
            />

            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold">Jaykishan Saharan</h3>
              <p className="mt-2 font-medium text-cyan-600 dark:text-cyan-400">
                Full Stack Developer
              </p>
              <p className="mx-auto mt-4 max-w-md leading-7 text-[var(--muted)]">
                Building immersive digital experiences with modern web
                technologies and thoughtful user interfaces.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                ["10+", "Projects"],
                ["5+", "Technologies"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-4 text-center"
                >
                  <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                    {value}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-2 lg:gap-14">
          <div className="grid gap-4 sm:grid-cols-2">
            {storyCards.map((card, index) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <span className="text-2xl" aria-hidden="true">{card.icon}</span>
                <h3 className="mt-3 font-bold">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {card.text}
                </p>
              </motion.article>
            ))}
          </div>

          <div>
            <div className="mb-7">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                The path so far
              </p>
              <h3 className="mt-2 text-3xl font-bold sm:text-4xl">
                My <span className="text-cyan-600 dark:text-cyan-400">Journey</span>
              </h3>
              <p className="mt-3 leading-7 text-[var(--muted)]">
                A few milestones in my learning and development journey.
              </p>
            </div>

            <ol className="space-y-4">
              {journey.map((item) => (
                <li
                  key={`${item.year}-${item.title}`}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <p className="text-sm font-bold tracking-wide text-cyan-600 dark:text-cyan-400">
                    {item.year}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold">{item.title}</h4>
                  <p className="mt-2 leading-6 text-[var(--muted)]">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 lg:mt-20">
          <div className="mb-9 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              What I work with
            </p>
            <h3 className="mt-2 text-3xl font-bold sm:text-4xl">
              Tech <span className="text-cyan-600 dark:text-cyan-400">Stack</span>
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {stacks.map((stack) => (
              <div
                key={stack.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h4 className="text-lg font-bold">{stack.title}</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {stack.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-2 text-sm text-[var(--muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}