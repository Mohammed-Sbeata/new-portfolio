type IconProps = { className?: string };

export function EmailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#EA4335" />
      <path d="M3.5 6.5 12 13l8.5-6.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <path d="M3.5 18.5 10.2 12.3" stroke="#fff" strokeWidth="1.4" fill="none" />
      <path d="M20.5 18.5 13.8 12.3" stroke="#fff" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        fill="#fff"
        d="M12.04 5.2c-3.74 0-6.78 3.02-6.78 6.74 0 1.19.31 2.3.9 3.28L5.2 18.8l3.7-.96a6.77 6.77 0 0 0 3.14.76h.01c3.74 0 6.78-3.02 6.78-6.74S15.78 5.2 12.04 5.2Zm3.95 9.55c-.17.47-.96.9-1.34.95-.35.06-.78.08-1.26-.08-.29-.1-.66-.21-1.13-.42-1.99-.86-3.28-2.86-3.38-3-.1-.13-.8-1.06-.8-2.03s.5-1.44.69-1.64c.17-.2.38-.25.51-.25h.37c.12 0 .28-.05.43.33.17.4.57 1.4.62 1.5.05.1.08.22 0 .35-.08.13-.12.22-.24.34-.12.12-.25.26-.36.35-.12.1-.24.2-.1.4.13.2.6.98 1.28 1.6.89.79 1.61 1.04 1.84 1.16.23.12.37.1.5-.06.14-.16.58-.67.74-.9.16-.23.31-.19.52-.11.22.08 1.37.65 1.6.76.24.12.4.18.46.28.06.1.06.57-.11 1.04Z"
      />
    </svg>
  );
}

export function TelegramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#229ED9" />
      <path
        fill="#fff"
        d="M17.8 7.2 6.7 11.5c-.8.3-.8.8-.1 1l2.8.9 1.1 3.4c.1.4.3.5.6.5.4 0 .5-.2.7-.4l1.6-1.5 3.1 2.3c.6.3 1 .1 1.1-.5l2-9.4c.2-.8-.3-1.1-.8-.6ZM9.6 13.2l6.1-3.8c.2-.1.4 0 .2.1l-5 4.5-.2 2-1.1-2.8Z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M8.1 9.4H5.7V18h2.4V9.4ZM6.9 5.4A1.4 1.4 0 1 0 6.9 8a1.4 1.4 0 0 0 0-2.6ZM18.3 12.7c0-2.3-.5-4.1-3.3-4.1-1.3 0-2.2.6-2.6 1.2h-.1V9.4h-2.3V18h2.4v-4.3c0-1.1.2-2.2 1.6-2.2 1.4 0 1.4 1.3 1.4 2.3V18h2.4v-5.3Z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <radialGradient id="ig" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig)" />
      <rect
        x="6.2"
        y="6.2"
        width="11.6"
        height="11.6"
        rx="3.4"
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="16.2" cy="7.8" r="1" fill="#fff" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path
        fill="#fff"
        d="M13.6 19.2v-6.5h2.2l.3-2.5h-2.5V8.7c0-.7.2-1.2 1.3-1.2h1.4V5.2c-.2 0-1.1-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.5h2.2v6.5h3.2Z"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#000" />
      <path
        fill="#fff"
        d="M6.2 6.5h2.8l3 4.1 3.5-4.1H18l-4.7 5.4L18.3 17.5h-2.8l-3.2-4.4-3.7 4.4H6l5-5.7L6.2 6.5Z"
      />
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#181717" />
      <path
        fill="#fff"
        d="M12 5.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.46-.15.46-.33v-1.16c-1.9.41-2.3-.82-2.3-.82-.3-.76-.74-.96-.74-.96-.6-.41.05-.4.05-.4.67.05 1.02.69 1.02.69.6 1.03 1.57.73 1.95.56.06-.44.23-.73.42-.9-1.5-.17-3.07-.75-3.07-3.34a2.61 2.61 0 0 1 .7-1.81 2.42 2.42 0 0 1 .07-1.79s.57-.18 1.87.69a6.45 6.45 0 0 1 3.4 0c1.3-.87 1.87-.69 1.87-.69.25.56.18 1.19.09 1.79a2.6 2.6 0 0 1 .7 1.81c0 2.6-1.58 3.17-3.08 3.34.24.21.46.62.46 1.25v1.85c0 .18.12.4.47.33A6.8 6.8 0 0 0 12 5.2Z"
      />
    </svg>
  );
}

const iconMap = {
  email: EmailIcon,
  whatsapp: WhatsAppIcon,
  telegram: TelegramIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
  github: GitHubIcon,
} as const;

export function SocialIcon({
  id,
  className = "h-5 w-5",
}: {
  id: string;
  className?: string;
}) {
  const Icon = iconMap[id as keyof typeof iconMap];
  if (!Icon) return null;
  return <Icon className={className} />;
}
