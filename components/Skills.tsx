"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SkillCard from "./SkillCard";
import SkillModal from "./SkillModal";

const skillsData = [
  { name: "HTML", icon: "FaHtml5", topics: ["Semantic tags", "Forms", "Structure"], description: "Markup language for web pages." },
  { name: "CSS", icon: "FaCss3Alt", topics: ["Flexbox", "Grid", "Animations"], description: "Styling and responsive layouts." },
  { name: "C", icon: "SiC", topics: ["Pointers", "Functions", "Memory"], description: "Foundation programming language." },
  { name: "C++", icon: "SiCplusplus", topics: ["OOP", "STL", "DSA"], description: "Powerful programming language." },
  { name: "Python", icon: "FaPython", topics: ["Automation", "AI", "Backend"], description: "Versatile modern language." },
  { name: "Java", icon: "FaJava", topics: ["OOP", "JDBC", "Swing"], description: "Robust object-oriented language." },
  { name: "MySQL", icon: "SiMysql", topics: ["Queries", "Databases", "Joins"], description: "Relational database system." },
  { name: "React", icon: "FaReact", topics: ["Hooks", "State", "Props", "Context API"], description: "Building dynamic interfaces with reusable components." },
  { name: "Next.js", icon: "SiNextdotjs", topics: ["App Router", "SSR", "SSG"], description: "Full-stack React framework." },
  { name: "JavaScript", icon: "SiJavascript", topics: ["ES6+", "Async/Await", "Closures"], description: "Core language of the web." },
  { name: "Tailwind", icon: "SiTailwindcss", topics: ["Responsive design", "Utility CSS"], description: "Utility-first CSS framework." },
  { name: "Framer Motion", icon: "SiFramer", topics: ["Animations", "Transitions"], description: "Motion and animation for React interfaces." },
  { name: "Firebase", icon: "SiFirebase", topics: ["Auth", "Database"], description: "Backend application services." },
  { name: "Node.js", icon: "FaNodeJs", topics: ["APIs", "Backend"], description: "JavaScript runtime for server-side development." },
  { name: "MongoDB", icon: "SiMongodb", topics: ["Databases", "NoSQL"], description: "Document-oriented database system." },
  { name: "Blender", icon: "SiBlender", topics: ["3D Modeling", "Rendering", "Animation"], description: "3D design and rendering software." },
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<
    (typeof skillsData)[number] | null
  >(null);

  return (
    <section
      id="skills"
      className="bg-[var(--page-bg)] px-5 pt-14 pb-6 text-[var(--text)] transition-colors duration-300 sm:px-8 sm:pt-16 sm:pb-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">
            Tools I use
          </p>
          <h2 className="text-4xl font-bold sm:text-5xl">
            My <span className="text-cyan-600 dark:text-cyan-400">Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--muted)]">
            Technologies and tools I use to build modern digital experiences.
            Select a skill to see the topics I have explored.
          </p>
        </div>

        <div className="grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {skillsData.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
              className="w-full"
            >
              <SkillCard
                skill={skill}
                onClick={() => setSelectedSkill(skill)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <SkillModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </section>
  );
}