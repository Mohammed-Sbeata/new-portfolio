export type SocialLink = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
};

export const socials: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:mohammedsbeata@gmail.com",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/972595823550",
    external: true,
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/Mohammed_31_10",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohammed-sbeata-1a0a04283/",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/mohammad_sbeata/",
    external: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/mohammed.m.sbeata",
    external: true,
  },
  {
    id: "x",
    label: "X / Twitter",
    href: "https://x.com/Abu_Jwad123456",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Mohammed-Sbeata",
    external: true,
  },
];

export const contactEmail = "mohammedsbeata@gmail.com";
