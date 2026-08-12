export type ExperienceBulletGroup = {
  title: string;
  items: string[];
};

export type ExperienceMedia = {
  src: string;
  alt: string;
  caption?: string;
};

export type Experience = {
  role: string;
  org: string;
  orgNote?: string;
  location?: string;
  period: string;
  summary: string;
  logo: string;
  media?: ExperienceMedia;
  gallery?: ExperienceMedia[];
  groups: ExperienceBulletGroup[];
};

export const experiences: Experience[] = [
  {
    role: "Hack for Gaza 2025 — Full-Stack Contributor",
    org: "Deen Developers",
    orgNote: "In collaboration with Gaza Sky Geeks",
    location: "London, UK · Remote",
    period: "Jul 2025 · 1 mo",
    logo: "/logos/deen.png",
    gallery: [
      {
        src: "/hack-for-gaza.png",
        alt: "Eng.Mohammed Sbeata — Hack for Gaza 2025 MediBridge participant card",
      },
      {
        src: "/hack-medibridge-collab.jpg",
        alt: "MediBridge team remote collaboration on Google Meet and Canva",
      },
      {
        src: "/hack-medibridge-timeline.jpg",
        alt: "MediBridge team presenting Gaza deployment timelines",
      },
    ],
    media: {
      src: "/hack-for-gaza.png",
      alt: "Eng.Mohammed Sbeata at Hack for Gaza 2025 — MediBridge",
      caption: "Hack for Gaza 2025 · MediBridge",
    },
    summary:
      "Built MediBridge with an international team — a secure platform connecting doctors in Gaza with global medical consultants to manage complex patient cases.",
    groups: [
      {
        title: "Product & MVP",
        items: [
          "Collaborated with a diverse international team to ideate and develop the MVP.",
          "Contributed to a real-world solution for medical needs in Gaza under constrained conditions.",
        ],
      },
      {
        title: "Full-stack contribution",
        items: [
          "Implemented user flows and healthcare-related features across the platform.",
          "Supported UX decisions and database schema planning for secure case management.",
        ],
      },
      {
        title: "Impact",
        items: [
          "Strengthened teamwork and problem-solving while shipping meaningful tech under real-world constraints.",
          "Connected engineering craft with humanitarian healthcare outcomes through MediBridge.",
        ],
      },
    ],
  },
  {
    role: "Daily Social Worker",
    org: "ACTED",
    orgNote: "Supporting REACH Initiative under IMPACT Initiatives",
    location: "Northern Gaza",
    period: "Recent",
    logo: "/logos/acted.png",
    gallery: [
      {
        src: "/acted-field-1.jpg",
        alt: "Eng.Mohammed Sbeata during ACTED field operations in Northern Gaza",
      },
      {
        src: "/acted-field-2.jpg",
        alt: "ACTED field vest during site assessment amid damaged buildings",
      },
      {
        src: "/acted-field.jpg",
        alt: "ACTED shelter setup with UNICEF and IOM materials",
      },
    ],
    media: {
      src: "/acted-field.jpg",
      alt: "ACTED field work — shelter setup with UNICEF and IOM materials",
      caption: "ACTED field operations · Northern Gaza",
    },
    summary:
      "Field research, information management, MEAL, and distribution support across shelter, market, and humanitarian assistance programs.",
    groups: [
      {
        title: "Research & information management",
        items: [
          "Supported REACH / IMPACT field research, information management, and data collection.",
          "Built and maintained Key Informant (KI) networks using snowball sampling through field contacts, camp/site management teams, and collective shelters.",
          "Conducted market research and KI mapping for Shelter and Non-Food Items (SNFI), and developed dedicated market information networks.",
          "Supported monitoring of SNFI availability and accessibility in local markets.",
        ],
      },
      {
        title: "Surveys & MEAL",
        items: [
          "Implemented HOVA Follow-up surveys through structured phone-based data collection.",
          "Contributed to the Movements Intentions Survey (MIS) with field data collection on population movement intentions.",
          "Provided MEAL support through field assessments and verification of shelter/tent needs in Northern Gaza.",
          "Conducted Post-Distribution Monitoring (PDM) via phone-based beneficiary follow-up.",
        ],
      },
      {
        title: "Distributions & verification",
        items: [
          "Supported hygiene kit and plastic sheeting/tarpaulin distributions.",
          "Supported beneficiary verification and household location checks for WFP food assistance, linking households to nearest distribution points.",
          "Verified and updated beneficiary information for hygiene voucher households.",
        ],
      },
      {
        title: "Field operations & documentation",
        items: [
          "Participated in Site Management and Cash for Work (CFW) activities, including site maintenance support.",
          "Supported shelter rehabilitation with field-level follow-up and implementation support.",
          "Assisted project documentation and reporting — scanning, organizing, and digitizing records.",
        ],
      },
    ],
  },
  {
    role: "Code Academy — Full-Stack Trainee",
    org: "Gaza Sky Geeks",
    orgNote: "6-month full-time bootcamp",
    location: "Gaza Strip · On-site",
    period: "Feb 2023 – Jul 2023 · 6 mo",
    logo: "/logos/gsg.png",
    summary:
      "Completed a full-time Code Academy bootcamp covering JavaScript frontend and backend frameworks, plus personal and professional skills development.",
    groups: [
      {
        title: "Technical training",
        items: [
          "Trained in web development using the PERN stack (PostgreSQL, Express, React, Node.js).",
          "Trained in web development using the MERN stack (MongoDB, Express, React, Node.js).",
        ],
      },
      {
        title: "Professional growth",
        items: [
          "Built foundational full-stack engineering habits through intensive, structured practice.",
          "Developed personal and soft skills alongside technical delivery in a full-time program.",
        ],
      },
    ],
  },
];
