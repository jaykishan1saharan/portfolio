"use client";

import { useRef, useState } from "react";

type ProjectProps = {
  project: {
    title: string;
    description: string;
    tech: string[];
    features: string[];
    github: string;
    demo: string;
    images: string[];
  };
  number: number;
};

export default function ProjectCard({ project, number }: ProjectProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  return (
    <article className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl shadow-slate-900/5 transition-colors duration-300 sm:p-10 lg:p-12">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
        Project {number.toString().padStart(2, "0")}
      </p>

      <h3 className="mb-5 text-3xl font-bold leading-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
        {project.title}
      </h3>

      <p className="max-w-4xl text-base leading-7 text-[var(--muted)] sm:text-lg">
        {project.description}
      </p>

      <div className="mt-7 flex flex-wrap gap-2.5">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-cyan-600/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-700 dark:border-cyan-400/20 dark:text-cyan-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-9 flex flex-wrap gap-x-10 gap-y-5">
        {[
          ["5+", "Features"],
          ["100%", "Responsive"],
          ["Full Stack", "Architecture"],
        ].map(([value, label]) => (
          <div key={label}>
            <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 sm:text-3xl">
              {value}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">{label}</p>
          </div>
        ))}
      </div>

      {project.features?.length > 0 && (
        <ul className="mt-9 grid gap-3 md:grid-cols-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-3 text-[var(--text)]"
            >
              <span className="mr-2 text-cyan-600 dark:text-cyan-400">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-cyan-500 px-6 py-3 text-center font-semibold text-slate-950 hover:-translate-y-0.5 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
          >
            GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-cyan-600/50 px-6 py-3 text-center font-semibold text-cyan-700 hover:bg-cyan-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-cyan-300"
          >
            Live demo
          </a>
        )}
      </div>

      {project.images?.length > 0 && (
        <div className="relative mt-12">
          <h4 className="mb-5 text-xl font-bold text-[var(--text)] sm:text-2xl">
            Project screenshots
          </h4>

          <button
            type="button"
            aria-label="Scroll screenshots left"
            onClick={() =>
              galleryRef.current?.scrollBy({
                left: -450,
                behavior: "smooth",
              })
            }
            className="absolute left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-md hover:border-cyan-500 sm:flex"
          >
            ‹
          </button>

          <button
            type="button"
            aria-label="Scroll screenshots right"
            onClick={() =>
              galleryRef.current?.scrollBy({
                left: 450,
                behavior: "smooth",
              })
            }
            className="absolute right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-md hover:border-cyan-500 sm:flex"
          >
            ›
          </button>

          <div
            ref={galleryRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
          >
            {project.images.map((image) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedImage(image)}
                className="h-48 min-w-[260px] snap-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] sm:h-56 sm:min-w-[340px] lg:h-64 lg:min-w-[450px]"
                aria-label="View larger project screenshot"
              >
                <img
                  src={image}
                  alt={`${project.title} screenshot`}
                  className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedImage && (
        <button
          type="button"
          aria-label="Close enlarged screenshot"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/90 p-5 sm:p-10"
        >
          <img
            src={selectedImage}
            alt={`${project.title} enlarged screenshot`}
            className="max-h-[90vh] max-w-[95vw] rounded-2xl object-contain shadow-2xl"
          />
        </button>
      )}
    </article>
  );
}