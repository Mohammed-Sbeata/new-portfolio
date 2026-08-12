"use client";

import { useMemo, useState } from "react";
import {
  categoryLabels,
  projects,
  type ProjectCategory,
} from "@/data/projects";

const filters: Array<ProjectCategory | "all"> = [
  "all",
  "health",
  "mobile",
  "commerce",
  "apis",
  "web",
];

export function ProjectArchive() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const visible = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((p) => p.category.includes(active));
  }, [active]);

  return (
    <section id="work" className="relative bg-mist/40 px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
            Archive
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Organized by intention
          </h2>
          <p className="mt-4 max-w-2xl text-ink/60">
            Every repository sorted into product lanes — not a raw dump, a
            readable map of how I build.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className="filter-chip rounded-full border border-ink/12 bg-paper px-4 py-2 text-sm font-medium text-ink/70"
              data-active={active === filter}
              onClick={() => setActive(filter)}
            >
              {categoryLabels[filter]}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-ink/10 bg-paper">
          <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-ink/8 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/35 md:grid-cols-[1.4fr_1fr_auto_auto] md:px-7">
            <span>Project</span>
            <span className="hidden md:inline">Focus</span>
            <span className="hidden md:inline">Stack</span>
            <span>Year</span>
          </div>

          <ul>
            {visible.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-row grid grid-cols-[1fr_auto] items-center gap-4 border-b border-ink/6 px-5 py-5 last:border-b-0 md:grid-cols-[1.4fr_1fr_auto_auto] md:px-7"
                >
                  <div>
                    <p className="font-display text-xl font-semibold tracking-tight text-ink">
                      {project.title}
                    </p>
                    <p className="mt-1 text-sm text-ink/50 md:hidden">
                      {project.tagline}
                    </p>
                  </div>
                  <p className="hidden text-sm text-ink/55 md:block">
                    {project.tagline}
                  </p>
                  <p className="hidden font-mono text-xs text-ink/45 md:block">
                    {project.stack.join(" · ")}
                  </p>
                  <div className="flex items-center gap-3 justify-self-end">
                    <span className="font-mono text-xs text-ink/45">
                      {project.year}
                    </span>
                    <span
                      className="text-ember"
                      aria-hidden
                    >
                      ↗
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 text-sm text-ink/45">
          Showing {visible.length} of {projects.length} curated projects
        </p>
      </div>
    </section>
  );
}
