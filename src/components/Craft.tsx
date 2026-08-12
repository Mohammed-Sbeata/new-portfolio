import Image from "next/image";
import { profile, skills } from "@/data/projects";
import { asset } from "@/lib/asset";

export function Craft() {
  return (
    <section id="craft" className="relative bg-paper px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <div>
          <div className="mb-8 flex items-center gap-5">
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-signal-bright/40 ring-offset-4 ring-offset-paper">
              <Image
                src={asset(profile.avatar)}
                alt={profile.name}
                fill
                sizes="80px"
                className="object-cover object-[center_15%]"
              />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
                Craft
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-ink">
                {profile.name}
              </p>
            </div>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Full stack with product instinct
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/65">
            I move comfortably across frontend, backend, and mobile — shipping
            interfaces people feel and APIs systems can trust. Health tech,
            commerce, and Flutter apps sit at the center of my recent work.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/55">
            The goal is always the same: clear architecture, readable UX, and
            delivery that holds up beyond the demo.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.group}
              className="rounded-3xl border border-ink/8 bg-paper-deep/70 p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
                {skill.group}
              </p>
              <ul className="mt-4 space-y-2">
                {skill.items.map((item) => (
                  <li key={item} className="text-sm font-medium text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
