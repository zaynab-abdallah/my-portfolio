import { projects, type Project } from "@/data/projects";
import { skillCategories } from "@/data/skills";

/**
 * Which featured projects use each skill, so the Skills section can point to real evidence.
 *
 * Every rule below is grounded in src/data/projects.ts:
 * - `tech`: the project's own tech list contains one of these names;
 * - `text`: the project's description mentions the phrase;
 * - `host`: the project's live URL is deployed there;
 * - `projects`: named explicitly (verified against the project's repository).
 * A skill without a rule is simply not linked to any featured project.
 */
interface UsageRule {
  tech?: string[];
  text?: string[];
  host?: string[];
  projects?: string[];
  /** Every project (all are on GitHub). */
  all?: boolean;
}

const RULES: Record<string, UsageRule> = {
  "HTML5 / CSS3": { tech: ["HTML", "CSS"] },
  "JavaScript (ES6+)": { tech: ["JavaScript"] },
  React: { tech: ["React"] },
  "Next.js (App Router)": { tech: ["Next.js"] },
  "Tailwind CSS": { tech: ["Tailwind CSS"] },
  "React Router": { tech: ["React Router"] },
  "Context API": { tech: ["Context API"] },
  "Framer Motion": { tech: ["Framer Motion"] },
  "Bootstrap 5": { text: ["Bootstrap 5"] },

  Python: { tech: ["Python"] },
  FastAPI: { tech: ["FastAPI"] },
  "SQLAlchemy (async)": { tech: ["SQLAlchemy"] },
  Pydantic: { projects: ["FastAPI Blog"] },
  "JWT Authentication": { tech: ["JWT Auth"] },
  "Next.js API Routes": { text: ["Next.js API route"] },
  "Authentication (Kinde Auth)": { tech: ["Kinde Auth"] },
  "Appwrite (Backend-as-a-Service)": { tech: ["Appwrite"] },

  PostgreSQL: { tech: ["PostgreSQL"] },
  "Alembic (migrations)": { tech: ["Alembic"] },
  "Appwrite Databases": { tech: ["Appwrite"] },

  "REST APIs (Fetch)": { tech: ["DummyJSON API", "Open-Meteo API", "TMDB API"] },
  "TMDB API": { tech: ["TMDB API"] },
  "Open-Meteo API": { tech: ["Open-Meteo API"] },
  "DummyJSON API": { tech: ["DummyJSON API"] },

  Pytest: { tech: ["Pytest"] },
  Docker: { tech: ["Docker"] },
  "Git / GitHub": { all: true },
  Vite: { tech: ["Vite"] },
  Vercel: { host: ["vercel.app"] },
  "GitHub Pages / GitHub Actions": { host: ["github.io"] },
  "shadcn/ui": { tech: ["shadcn/ui"] },
  "Progressive Web Apps (PWA)": { tech: ["PWA"] },
};

const matches = (rule: UsageRule, project: Project) =>
  !!rule.all ||
  !!rule.tech?.some((name) => project.tech.includes(name)) ||
  !!rule.text?.some((phrase) => project.description.includes(phrase)) ||
  !!rule.host?.some((host) => project.liveUrl?.includes(host)) ||
  !!rule.projects?.includes(project.title);

/** Skill name -> titles of the featured projects that use it (empty when none do). */
export const skillUsage: Record<string, string[]> = Object.fromEntries(
  skillCategories.flatMap((category) =>
    category.skills.map((skill) => {
      const rule = RULES[skill];
      return [skill, rule ? projects.filter((p) => matches(rule, p)).map((p) => p.title) : []];
    }),
  ),
);
