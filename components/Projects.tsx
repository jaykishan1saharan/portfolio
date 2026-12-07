import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[var(--page-bg)] px-4 pt-8 pb-16 text-[var(--text)] transition-colors duration-300 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8 lg:pt-12 lg:pb-24"
    >
      <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">
          Selected work
        </p>

        <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          My <span className="text-cyan-600 dark:text-cyan-400">Projects</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
          A selection of applications and experiments built with modern
          technologies.
        </p>
      </div>

      <div className="mx-auto max-w-7xl space-y-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            number={index + 1}
          />
        ))}
      </div>
    </section>
  );
}