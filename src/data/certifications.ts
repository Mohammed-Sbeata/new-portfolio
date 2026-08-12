export type Certification = {
  title: string;
  issuer: string;
  issued: string;
  logo: string;
  skills?: string[];
  note?: string;
};

export const certifications: Certification[] = [
  {
    title: "Fire Safety & Basic Firefighting Training",
    issuer: "ACTED",
    issued: "2026",
    logo: "/logos/acted.png",
    skills: ["Fire Safety", "Firefighting"],
  },
  {
    title: "ICDL — International Computer Driving License",
    issuer: "DataCamp",
    issued: "2025",
    logo: "/logos/icdl.png",
    skills: ["ICDL", "Computer Literacy"],
  },
  {
    title: "Intermediate Python",
    issuer: "DataCamp",
    issued: "Apr 2025",
    logo: "/logos/datacamp.png",
    skills: ["Python"],
  },
  {
    title: "Understanding Machine Learning",
    issuer: "DataCamp",
    issued: "Apr 2025",
    logo: "/logos/datacamp.png",
    skills: ["Machine Learning"],
  },
  {
    title: "Back-End Web Developer · Node.js",
    issuer: "edX · IBM",
    issued: "Mar 2025 – May 2025",
    logo: "/logos/edx.png",
    skills: ["Node.js"],
    note: "IBM CAD220EN",
  },
  {
    title: "English Language — 12 Levels",
    issuer: "Best English Center, Palestine",
    issued: "2021 – 2022",
    logo: "/logos/best-english.svg",
    skills: ["English"],
  },
  {
    title: "The Art of Speaking and Oratory",
    issuer: "Tops & Leaders Center, Gaza",
    issued: "2019",
    logo: "/logos/tops-leaders.svg",
    skills: ["Public Speaking"],
  },
  {
    title: "First Aid — Ambulance Officers & Drivers Habilitation",
    issuer: "Gaza",
    issued: "2018",
    logo: "/logos/firstaid.png",
    skills: ["First Aid"],
  },
];
