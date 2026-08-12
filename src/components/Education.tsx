import { education } from "@/data/education";
import { OrgLogo } from "@/components/OrgLogo";

export function Education() {
  return (
    <section id="education" className="relative bg-mist/35 px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
            Education
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Formal foundations
          </h2>
          <p className="mt-4 text-ink/60">
            Degree-level software engineering plus targeted backend certification.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <article
              key={`${item.school}-${item.credential}`}
              className="flex flex-col rounded-3xl border border-ink/10 bg-paper p-7 md:p-9"
            >
              <div className="flex items-start gap-4">
                <OrgLogo src={item.logo} alt={`${item.school} logo`} size={56} />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ember">
                    {item.period}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink md:text-[1.7rem]">
                    {item.school}
                  </h3>
                  {item.schoolAr ? (
                    <p className="mt-1 text-sm text-ink/45" dir="rtl">
                      {item.schoolAr}
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="mt-5 text-base font-semibold text-ink/80">
                {item.credential}
                {item.field ? (
                  <span className="font-medium text-ink/50"> · {item.field}</span>
                ) : null}
              </p>
              {item.details ? (
                <ul className="mt-5 space-y-3">
                  {item.details.map((line) => (
                    <li
                      key={line}
                      className="relative pl-4 text-sm leading-relaxed text-ink/65 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-signal-bright"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.highlight ? (
                <p className="mt-6 border-t border-ink/8 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
                  {item.highlight}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
