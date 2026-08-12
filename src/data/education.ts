export type Education = {
  school: string;
  schoolAr?: string;
  credential: string;
  field?: string;
  period: string;
  location?: string;
  logo: string;
  details?: string[];
  highlight?: string;
};

export const education: Education[] = [
  {
    school: "Islamic University of Gaza",
    schoolAr: "الجامعة الإسلامية بغزة",
    credential: "Bachelor of Software Engineering",
    field: "Software Engineering",
    period: "Sep 2021 – Oct 2025",
    location: "Gaza",
    logo: "/logos/iug.jpg",
    details: [
      "Core training across software engineering fundamentals and modern web stacks.",
      "Hands-on work with JavaScript, PostgreSQL, and related full-stack technologies.",
    ],
    highlight: "University degree",
  },
  {
    school: "edX",
    credential: "Course · Node.js",
    field: "Back-End Web Developer",
    period: "Mar 2025 – May 2025",
    logo: "/logos/edx.png",
    details: [
      "Completed IBM Back-End Web Developer Node.js certification track (CAD220EN).",
      "Focused on server-side JavaScript, APIs, and backend development practices.",
    ],
    highlight: "IBM CAD220EN Certificate",
  },
];
