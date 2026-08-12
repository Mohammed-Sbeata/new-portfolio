import { featuredProjects } from "@/data/projects";

export function FeaturedWork() {
  return (
    <section className="relative bg-paper px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
              Selected work
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
              Projects that define the craft
            </h2>
          </div>
          <p className="max-w-sm text-ink/60">
            Curated from GitHub — health platforms, mobile apps, commerce, and
            API-driven builds.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <a
              key={project.slug}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative overflow-hidden rounded-3xl border border-ink/8 bg-paper-deep p-7 transition duration-500 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_30px_80px_-40px_rgba(11,28,36,0.45)] md:p-9 ${
                index === 0 ? "md:col-span-2 md:min-h-[280px]" : ""
              }`}
              style={{
                backgroundImage: `radial-gradient(900px 280px at ${index % 2 === 0 ? "100%" : "0%"} 0%, ${project.accent}22, transparent 55%)`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/40">
                    {project.year} · {project.stack.join(" · ")}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base text-ink/65 md:text-lg">
                    {project.tagline}
                  </p>
                </div>
                <span
                  className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink transition group-hover:bg-ink group-hover:text-paper"
                  aria-hidden
                >
                  ↗
                </span>
              </div>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/50">
                {project.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
