import { profile } from "@/data/projects";
import { contactEmail, socials } from "@/data/socials";
import { SocialIcon } from "@/components/SocialIcons";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink px-6 py-24 text-paper md:px-8 md:py-32"
    >
      <div
        className="orb absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,163,90,0.16),transparent_70%)] blur-2xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-bright">
          Contact
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">
          Let&apos;s build the{" "}
          <span className="text-signal-bright">next thing</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-paper/65">
          Open to collaborations, freelance work, and full-time roles where
          product quality and engineering craft matter.
        </p>

        <a
          href={`mailto:${contactEmail}`}
          className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-signal-bright transition hover:text-[#d4b56a]"
        >
          <SocialIcon id="email" className="h-5 w-5" />
          {contactEmail}
        </a>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-paper/12 bg-paper/[0.03] px-4 py-5 transition hover:border-paper/25 hover:bg-paper/[0.06]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] transition group-hover:-translate-y-0.5">
                <SocialIcon id={item.id} className="h-7 w-7" />
              </span>
              <span className="text-xs font-medium text-paper/70 group-hover:text-paper">
                {item.label}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-signal-bright px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-[#d4b56a]"
          >
            GitHub profile
          </a>
          <a
            href={`mailto:${contactEmail}`}
            className="rounded-full border border-paper/25 px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-signal-bright/50 hover:text-signal-bright"
          >
            Send email
          </a>
        </div>
      </div>
    </section>
  );
}
