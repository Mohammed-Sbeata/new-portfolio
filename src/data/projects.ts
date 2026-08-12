export type ProjectCategory =
  | "featured"
  | "health"
  | "mobile"
  | "commerce"
  | "apis"
  | "web";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory[];
  stack: string[];
  github: string;
  live?: string;
  year: string;
  accent: string;
};

export const profile = {
  name: "Eng.Mohammed Sbeata",
  shortName: "Mohammed",
  handle: "Mohammed-Sbeata",
  title: "Software Engineer · Full Stack Developer",
  bio: "I craft product-ready web and mobile systems — from health platforms and e-commerce to Flutter apps and API-driven experiences.",
  avatar: "/mohammed.png",
  github: "https://github.com/Mohammed-Sbeata",
  repos: "https://github.com/Mohammed-Sbeata?tab=repositories",
  email: "mohammedsbeata@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-sbeata-1a0a04283/",
  followers: 136,
  publicRepos: 43,
};

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML/CSS", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "Express", "PHP", "REST APIs", "MongoDB"] },
  { group: "Mobile", items: ["Flutter", "Dart"] },
  { group: "Product", items: ["Auth flows", "API design", "UI systems", "Automation"] },
];

export const projects: Project[] = [
  {
    slug: "medibridge",
    title: "MediBridge",
    tagline: "Bridging care between patients and providers",
    description:
      "A TypeScript health platform focused on connecting medical workflows into one coherent product experience.",
    category: ["featured", "health"],
    stack: ["TypeScript", "Full Stack"],
    github: "https://github.com/Mohammed-Sbeata/MediBridge",
    year: "2025",
    accent: "#1FA2A0",
  },
  {
    slug: "meditrack-api",
    title: "MediTrack API",
    tagline: "Medication tracking, engineered as an API",
    description:
      "Backend services for tracking medications and clinical data — clean endpoints for reliable health tooling.",
    category: ["featured", "health", "apis"],
    stack: ["JavaScript", "Node.js", "API"],
    github: "https://github.com/Mohammed-Sbeata/MediTrack_API",
    year: "2025",
    accent: "#2E8B7A",
  },
  {
    slug: "ecommerce-mobiles",
    title: "Ecommerce Mobiles",
    tagline: "A storefront built for browsing and buying devices",
    description:
      "Full e-commerce flow for mobile devices — catalog, product detail, and shopping experience in JavaScript.",
    category: ["featured", "commerce"],
    stack: ["JavaScript", "E-commerce"],
    github: "https://github.com/Mohammed-Sbeata/Ecommerce_Mobiles",
    year: "2025",
    accent: "#C45C26",
  },
  {
    slug: "holy-quran-flutter",
    title: "Holy Qur'an Flutter",
    tagline: "A calm reading companion on mobile",
    description:
      "Flutter app for Qur'an reading with a focus on clarity, structure, and a respectful mobile UX.",
    category: ["featured", "mobile"],
    stack: ["Flutter", "Dart"],
    github: "https://github.com/Mohammed-Sbeata/Holy_Qura-an_Flutter",
    year: "2025",
    accent: "#3D6B4F",
  },
  {
    slug: "cloud-project",
    title: "Cloud Project",
    tagline: "Cloud-minded application architecture",
    description:
      "A substantial JavaScript project exploring cloud-ready app structure and service-oriented patterns.",
    category: ["featured", "apis"],
    stack: ["JavaScript", "Cloud"],
    github: "https://github.com/Mohammed-Sbeata/Cloud_Project",
    year: "2025",
    accent: "#3A6EA5",
  },
  {
    slug: "school-remootly",
    title: "School Remootly",
    tagline: "Remote learning, organized",
    description:
      "A school-oriented web experience designed to support remote education workflows and clarity for students.",
    category: ["featured", "web"],
    stack: ["JavaScript", "Education"],
    github: "https://github.com/Mohammed-Sbeata/School_Remootly",
    year: "2025",
    accent: "#6B5B95",
  },
  {
    slug: "small-hospital",
    title: "Small Hospital",
    tagline: "Clinic operations in PHP",
    description:
      "A compact hospital management system covering everyday clinical and administrative needs.",
    category: ["health"],
    stack: ["PHP"],
    github: "https://github.com/Mohammed-Sbeata/small_hospital",
    year: "2025",
    accent: "#1FA2A0",
  },
  {
    slug: "altmeds-api",
    title: "AltMeds API",
    tagline: "Alternative medicine data layer",
    description:
      "API service for alternative medication information — structured responses for health-related clients.",
    category: ["health", "apis"],
    stack: ["JavaScript", "API"],
    github: "https://github.com/Mohammed-Sbeata/AltMeds_API",
    year: "2025",
    accent: "#2E8B7A",
  },
  {
    slug: "reminder-app",
    title: "Reminder App",
    tagline: "Stay on schedule, on Flutter",
    description:
      "Mobile reminders with a clean Dart/Flutter foundation for everyday task and time management.",
    category: ["mobile"],
    stack: ["Flutter", "Dart"],
    github: "https://github.com/Mohammed-Sbeata/Reminder_App",
    year: "2025",
    accent: "#3D6B4F",
  },
  {
    slug: "train-flutter",
    title: "Train Flutter App",
    tagline: "Hands-on Flutter craft",
    description:
      "A large Flutter training app exploring UI patterns, navigation, and mobile product structure.",
    category: ["mobile"],
    stack: ["Flutter", "Dart"],
    github: "https://github.com/Mohammed-Sbeata/train_flutter_app",
    year: "2025",
    accent: "#3D6B4F",
  },
  {
    slug: "ecommerce-clothes",
    title: "Ecommerce Clothes",
    tagline: "Fashion retail on the web",
    description:
      "Clothing storefront with polished HTML presentation for browsing collections and products.",
    category: ["commerce", "web"],
    stack: ["HTML", "CSS"],
    github: "https://github.com/Mohammed-Sbeata/Ecommerce_Clothes",
    year: "2025",
    accent: "#C45C26",
  },
  {
    slug: "weather-api",
    title: "Weather API",
    tagline: "Forecast interfaces with real data",
    description:
      "Weather client experience wired to live API data — atmosphere, conditions, and presentation.",
    category: ["apis", "web"],
    stack: ["CSS", "API"],
    github: "https://github.com/Mohammed-Sbeata/Weather_API",
    year: "2025",
    accent: "#3A6EA5",
  },
  {
    slug: "movies-api",
    title: "Movies API",
    tagline: "Cinema data, searchable",
    description:
      "Movie discovery interface powered by API responses — browse, search, and explore titles.",
    category: ["apis"],
    stack: ["JavaScript", "API"],
    github: "https://github.com/Mohammed-Sbeata/Movies_API",
    year: "2025",
    accent: "#3A6EA5",
  },
  {
    slug: "food-api",
    title: "Food API",
    tagline: "Recipes & food discovery",
    description:
      "Food and recipe exploration UI connected to external APIs for rich culinary browsing.",
    category: ["apis", "web"],
    stack: ["CSS", "API"],
    github: "https://github.com/Mohammed-Sbeata/Food_API",
    year: "2025",
    accent: "#C45C26",
  },
  {
    slug: "nasa-api",
    title: "NASA API",
    tagline: "Space imagery from open data",
    description:
      "A visual experience consuming NASA open APIs — astronomy content with a clear presentation layer.",
    category: ["apis", "web"],
    stack: ["CSS", "API"],
    github: "https://github.com/Mohammed-Sbeata/Nasa_API",
    year: "2025",
    accent: "#3A6EA5",
  },
  {
    slug: "quiz-app-api",
    title: "Quiz App API",
    tagline: "Interactive quizzes from live data",
    description:
      "Quiz experience driven by API content — questions, scoring flow, and responsive UI.",
    category: ["apis"],
    stack: ["JavaScript", "API"],
    github: "https://github.com/Mohammed-Sbeata/QuizApp_API",
    year: "2025",
    accent: "#6B5B95",
  },
  {
    slug: "games-api",
    title: "Games API",
    tagline: "Game listings, API-first",
    description:
      "Lightweight games catalog fed by API endpoints for browsing and discovery.",
    category: ["apis"],
    stack: ["JavaScript", "API"],
    github: "https://github.com/Mohammed-Sbeata/Games_API",
    year: "2025",
    accent: "#6B5B95",
  },
  {
    slug: "photography",
    title: "Photography",
    tagline: "Visual storytelling on the web",
    description:
      "Photography portfolio site with strong visual hierarchy and gallery-focused layout.",
    category: ["web"],
    stack: ["HTML", "CSS"],
    github: "https://github.com/Mohammed-Sbeata/Photography",
    year: "2025",
    accent: "#5C6B73",
  },
  {
    slug: "food-lover",
    title: "Food Lover",
    tagline: "A tasteful restaurant presence",
    description:
      "Restaurant-style landing experience with rich imagery and inviting web presentation.",
    category: ["web"],
    stack: ["HTML", "CSS"],
    github: "https://github.com/Mohammed-Sbeata/Food-Lover",
    year: "2025",
    accent: "#C45C26",
  },
  {
    slug: "greatest-taste",
    title: "Greatest Taste",
    tagline: "Culinary brand on the page",
    description:
      "Food brand web experience emphasizing atmosphere, appetite, and polished HTML craft.",
    category: ["web"],
    stack: ["HTML", "CSS"],
    github: "https://github.com/Mohammed-Sbeata/Greatest_taste",
    year: "2025",
    accent: "#C45C26",
  },
  {
    slug: "dictionary-autocomplete",
    title: "Dictionary Auto Complete",
    tagline: "Type less, find words faster",
    description:
      "Autocomplete dictionary experience with smart suggestions as you type.",
    category: ["web"],
    stack: ["JavaScript"],
    github: "https://github.com/Mohammed-Sbeata/Dictionary_Auto_Complete",
    year: "2025",
    accent: "#5C6B73",
  },
  {
    slug: "pdf-to-pptx",
    title: "PDF → PPTX Automation",
    tagline: "Convert documents without the grind",
    description:
      "Automation utility that converts PDF content into PowerPoint presentations.",
    category: ["apis"],
    stack: ["JavaScript", "Automation"],
    github: "https://github.com/Mohammed-Sbeata/AutomationConvert_PDF_TO_PPTX",
    year: "2025",
    accent: "#3A6EA5",
  },
  {
    slug: "quiz-app",
    title: "Quiz App",
    tagline: "Early TypeScript product work",
    description:
      "Interactive quiz application built with TypeScript — foundational product and UI practice.",
    category: ["web"],
    stack: ["TypeScript"],
    github: "https://github.com/Mohammed-Sbeata/Quiz-App",
    year: "2023",
    accent: "#6B5B95",
  },
  {
    slug: "todo-mongodb",
    title: "ToDo · MongoDB",
    tagline: "Tasks with a real database",
    description:
      "Todo application backed by MongoDB — CRUD fundamentals with persistent storage.",
    category: ["apis"],
    stack: ["JavaScript", "MongoDB"],
    github: "https://github.com/Mohammed-Sbeata/ToDo-MongoDb",
    year: "2023",
    accent: "#3A6EA5",
  },
];

export const categoryLabels: Record<ProjectCategory | "all", string> = {
  all: "All work",
  featured: "Featured",
  health: "Health tech",
  mobile: "Mobile",
  commerce: "Commerce",
  apis: "APIs",
  web: "Web",
};

export const featuredProjects = projects.filter((p) =>
  p.category.includes("featured"),
);
