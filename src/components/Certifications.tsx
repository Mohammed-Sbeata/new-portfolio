import { certifications } from "@/data/certifications";
import { OrgLogo } from "@/components/OrgLogo";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative bg-paper px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
            Certifications
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            Licenses & credentials
          </h2>
          <p className="mt-4 text-ink/60">
            Technical credentials plus safety, language, and professional
            development certifications.
          </p>
        </div>

        <ul className="overflow-hidden rounded-3xl border border-ink/10 bg-paper-deep/50">
          {certifications.map((cert, index) => (
            <li
              key={`${cert.issuer}-${cert.title}`}
              className={`grid gap-4 px-6 py-6 md:grid-cols-[auto_1.4fr_1fr_auto] md:items-center md:gap-6 md:px-9 ${
                index !== certifications.length - 1 ? "border-b border-ink/8" : ""
              }`}
            >
              <OrgLogo src={cert.logo} alt={`${cert.issuer} logo`} size={48} />
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-ink/55">{cert.issuer}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(cert.skills ?? []).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ink/10 bg-paper px-3 py-1 text-xs font-medium text-ink/70"
                  >
                    {skill}
                  </span>
                ))}
                {cert.note ? (
                  <span className="rounded-full border border-signal-bright/30 bg-signal-bright/10 px-3 py-1 text-xs font-medium text-ember">
                    {cert.note}
                  </span>
                ) : null}
              </div>
              <p className="font-mono text-xs tracking-[0.12em] text-ink/45 md:justify-self-end">
                {cert.issued}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
