"use client";

import { useState, type MouseEvent } from "react";
import type { IconType } from "react-icons";
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";

type Skill = {
  name: string;
  icon: string;
  topics: string[];
  description: string;
};

type Props = {
  skill: Skill;
  onClick: () => void;
};

const faIcons = FaIcons as unknown as Record<string, IconType>;
const siIcons = SiIcons as unknown as Record<string, IconType>;

export default function SkillCard({ skill, onClick }: Props) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const Icon = faIcons[skill.icon] ?? siIcons[skill.icon];

  function handleMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;

    setRotation({
      x: -(pointerY - rect.height / 2) / 14,
      y: (pointerX - rect.width / 2) / 14,
    });
  }

  function resetRotation() {
    setRotation({ x: 0, y: 0 });
  }

  return (
    <button
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetRotation}
      onBlur={resetRotation}
      onClick={onClick}
      style={{
        transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
      className="flex min-h-40 w-full flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center shadow-sm transition duration-200 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-cyan-900/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:min-h-44"
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="mb-3 text-4xl text-[var(--accent)]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="mb-3 text-3xl text-[var(--accent)]"
        >
          ◈
        </span>
      )}

      <span className="font-semibold text-[var(--text)]">{skill.name}</span>
      <span className="mt-2 text-xs text-[var(--muted)]">View topics</span>
    </button>
  );
}