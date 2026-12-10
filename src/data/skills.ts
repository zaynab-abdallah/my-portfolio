/**
 * Technologies grouped by area. Only technologies used in published
 * projects are listed; no proficiency levels are claimed.
 */
export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5 / CSS3",
      "JavaScript (ES6+)",
      "React",
      "Responsive Design",
      "Next.js (App Router)",
      "Tailwind CSS",
      "React Router",
      "Context API",
      "Framer Motion",
      "TypeScript",
    ]
  },
  {
    title: "Backend Development",
    skills: [
      "Next.js API Routes",
      "Authentication (Kinde Auth)",
      "Appwrite (Backend-as-a-Service)",
    ]
  },
  {
    title: "Databases",
    skills: [
      "Appwrite Databases",
      "Browser Storage (localStorage)",
    ]
  },
  {
    title: "APIs & Integrations",
    skills: [
      "REST APIs (Fetch)",
      "TMDB API",
      "Open-Meteo API",
      "DummyJSON API",
    ]
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git / GitHub",
      "Vite",
      "Vercel",
      "GitHub Pages / GitHub Actions",
      "shadcn/ui",
      "Progressive Web Apps (PWA)",
    ]
  }
];
