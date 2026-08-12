import { profile } from "@/data/projects";
import { socials } from "@/data/socials";
import { SocialIcon } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-paper px-6 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-ink/70">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-ink/45">
            Built with Next.js · @{profile.handle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-ink/8 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <SocialIcon id={item.id} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
