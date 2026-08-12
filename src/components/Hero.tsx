import Image from "next/image";
import { profile } from "@/data/projects";
import { asset } from "@/lib/asset";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-paper"
    >
      <div className="absolute inset-0 md:inset-y-0 md:left-[36%] md:right-0">
        <Image
          src={asset("/mohammed.png")}
          alt={profile.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 64vw"
          className="object-cover object-[center_18%] opacity-45 md:opacity-100"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/40 md:bg-gradient-to-r md:from-ink md:via-ink/80 md:to-ink/15"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(196,163,90,0.12),transparent_55%)]"
          aria-hidden
        />
      </div>

      <div className="absolute inset-0 grid-wash opacity-30" aria-hidden />
      <div
        className="orb absolute -left-28 top-8 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(30,58,95,0.55),transparent_68%)] blur-2xl"
        aria-hidden
      />
      <div
        className="orb absolute bottom-0 left-1/3 h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(196,163,90,0.14),transparent_70%)] blur-2xl"
        style={{ animationDelay: "-5s" }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:justify-center md:px-8 md:pb-24 md:pt-20">
        <div className="max-w-2xl md:max-w-[54%]">
          <p className="reveal font-mono text-xs uppercase tracking-[0.28em] text-signal-bright">
            Portfolio · {new Date().getFullYear()}
          </p>

          <h1 className="name-line reveal reveal-delay-1 mt-5 font-display text-[clamp(1.65rem,3.8vw,2.75rem)] font-bold leading-tight tracking-[-0.02em]">
            Eng.Mohammed{" "}
            <span className="text-signal-bright">Sbeata</span>
          </h1>

          <p className="reveal reveal-delay-2 mt-6 max-w-md text-lg leading-relaxed text-paper/75 md:text-xl">
            {profile.bio}
          </p>

          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-signal-bright px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#d4b56a]"
            >
              Explore projects
              <span aria-hidden>↓</span>
            </a>
            <a
              href={profile.repos}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3 text-sm font-semibold text-paper transition hover:border-signal-bright/50 hover:text-signal-bright"
            >
              View GitHub
            </a>
          </div>
        </div>

        <div className="reveal reveal-delay-4 mt-16 flex flex-wrap gap-8 border-t border-paper/12 pt-8 text-sm text-paper/55 md:mt-20 md:max-w-[54%]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal-bright/80">
              Role
            </p>
            <p className="mt-1 text-paper/85">{profile.title}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal-bright/80">
              Repositories
            </p>
            <p className="mt-1 text-paper/85">{profile.publicRepos}+ public</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal-bright/80">
              Community
            </p>
            <p className="mt-1 text-paper/85">{profile.followers} followers</p>
          </div>
        </div>
      </div>
    </section>
  );
}
