import Image from "next/image";
import { experiences, type ExperienceMedia } from "@/data/experience";
import { OrgLogo } from "@/components/OrgLogo";
import { asset } from "@/lib/asset";

function ExperienceGallery({
  gallery,
  fallback,
  caption,
}: {
  gallery?: ExperienceMedia[];
  fallback?: ExperienceMedia;
  caption?: string;
}) {
  if (gallery && gallery.length > 0) {
    const [first, second, ...rest] = gallery;
    const label = caption ?? fallback?.caption;

    return (
      <figure className="mt-7">
        <div className="grid gap-3 md:grid-cols-2">
          {first ? (
            <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 aspect-[4/3] md:min-h-[320px]">
              <Image
                src={asset(first.src)}
                alt={first.alt}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-center"
              />
            </div>
          ) : null}
          {second ? (
            <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 aspect-[4/3] md:min-h-[320px]">
              <Image
                src={asset(second.src)}
                alt={second.alt}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-[center_30%]"
              />
            </div>
          ) : null}
        </div>

        {rest.length > 0 ? (
          <div className="mt-3 grid gap-3">
            {rest.map((item) => (
              <div
                key={item.src}
                className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-ink/10 bg-ink/5 md:aspect-[2.2/1]"
              >
                <Image
                  src={asset(item.src)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 960px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        ) : null}

        {label ? (
          <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
            {label}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (!fallback) return null;

  return (
    <figure className="mt-7 overflow-hidden rounded-2xl border border-ink/10 bg-ink/5">
      <div className="relative aspect-[16/9] w-full md:aspect-[2/1]">
        <Image
          src={asset(fallback.src)}
          alt={fallback.alt}
          fill
          sizes="(max-width: 768px) 100vw, 960px"
          className="object-cover object-center"
        />
      </div>
      {fallback.caption ? (
        <figcaption className="border-t border-ink/8 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
          {fallback.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative bg-paper px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
            Experience
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Experience that shaped the craft
          </h2>
          <p className="mt-4 text-ink/60">
            From Gaza Sky Geeks training to Hack for Gaza and ACTED field work —
            building skills and shipping under real constraints.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((job) => (
            <article
              key={`${job.org}-${job.role}`}
              className="overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-br from-paper-deep via-paper to-mist/40"
            >
              <div className="border-b border-ink/8 px-6 py-8 md:px-10 md:py-10">
                <div className="flex items-start gap-4 md:gap-5">
                  <OrgLogo src={job.logo} alt={`${job.org} logo`} size={58} />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ember">
                      {job.period}
                      {job.location ? ` · ${job.location}` : ""}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink md:text-4xl">
                      {job.role}
                    </h3>
                    <p className="mt-2 text-lg font-semibold text-ink/80">
                      {job.org}
                      {job.orgNote ? (
                        <span className="mt-1 block text-sm font-medium text-ink/50">
                          {job.orgNote}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/65">
                  {job.summary}
                </p>

                <ExperienceGallery
                  gallery={job.gallery}
                  fallback={job.media}
                  caption={job.media?.caption}
                />
              </div>

              <div className="grid gap-0 md:grid-cols-2">
                {job.groups.map((group) => (
                  <div
                    key={group.title}
                    className="border-t border-ink/8 px-6 py-7 md:border-r md:px-10 md:odd:border-r md:[&:nth-child(2n)]:border-r-0"
                  >
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ember">
                      {group.title}
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="relative pl-4 text-sm leading-relaxed text-ink/70 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-signal"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
