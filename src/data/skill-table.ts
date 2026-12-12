/**
 * How the Skills "periodic table" lays out the skills listed in data/skills.ts:
 * each skill's two-letter symbol and its column / row on the 13-column desktop grid,
 * and one colour family per skill category. Presentation only: the skills themselves
 * come from data/skills.ts and their project usage from data/skill-usage.ts.
 * A skill added without an entry here still appears, placed automatically.
 */
export interface SkillCell {
  symbol: string;
  column: number;
  row: number;
}

const cell = (symbol: string, column: number, row: number): SkillCell => ({ symbol, column, row });

export const skillCells: Record<string, SkillCell> = {
  "HTML5 / CSS3": cell("Ht", 1, 1),
  "JavaScript (ES6+)": cell("Js", 1, 2),
  React: cell("Re", 1, 3),
  "Responsive Design": cell("Rd", 1, 4),
  "Next.js (App Router)": cell("Nx", 2, 1),
  "Tailwind CSS": cell("Tw", 2, 2),
  "React Router": cell("Rr", 2, 3),
  "Context API": cell("Cx", 2, 4),
  "Framer Motion": cell("Fm", 3, 2),
  TypeScript: cell("Ts", 3, 3),
  "Bootstrap 5": cell("Bs", 3, 4),
  "REST APIs (Fetch)": cell("Ra", 4, 3),
  "TMDB API": cell("Tm", 5, 3),
  "Open-Meteo API": cell("Om", 4, 4),
  "DummyJSON API": cell("Dj", 5, 4),
  Python: cell("Py", 6, 3),
  FastAPI: cell("Fa", 7, 3),
  "SQLAlchemy (async)": cell("Sq", 8, 3),
  Pydantic: cell("Pd", 9, 3),
  "JWT Authentication": cell("Jw", 6, 4),
  "Next.js API Routes": cell("Ar", 7, 4),
  "Authentication (Kinde Auth)": cell("Kd", 8, 4),
  "Appwrite (Backend-as-a-Service)": cell("Aw", 9, 4),
  PostgreSQL: cell("Pg", 10, 3),
  "Alembic (migrations)": cell("Al", 11, 3),
  "Appwrite Databases": cell("Ad", 10, 4),
  "Browser Storage (localStorage)": cell("Ls", 11, 4),
  Pytest: cell("Pt", 12, 1),
  Docker: cell("Dk", 13, 1),
  "Git / GitHub": cell("Gh", 12, 2),
  Vite: cell("Vi", 13, 2),
  Vercel: cell("Vc", 12, 3),
  "GitHub Pages / GitHub Actions": cell("Gp", 13, 3),
  "shadcn/ui": cell("Sc", 12, 4),
  "Progressive Web Apps (PWA)": cell("Pw", 13, 4),
};

export interface SkillFamily {
  /** Title of the category in data/skills.ts. */
  category: string;
  name: string;
  /** Light theme: tile fill, tile border, accent. */
  bg: string;
  border: string;
  accent: string;
  /** Dark theme accent. */
  dark: string;
}

/** In reading and keyboard order. */
export const skillFamilies: SkillFamily[] = [
  { category: "Frontend Development", name: "Frontend", bg: "#F9DCE7", border: "#E39AB8", accent: "#B92257", dark: "#8B7BFF" },
  { category: "APIs & Integrations", name: "APIs & Integrations", bg: "#F1DAF5", border: "#D29BE0", accent: "#8E2EA6", dark: "#38C8E8" },
  { category: "Backend Development", name: "Backend", bg: "#E4DCFB", border: "#B09DF0", accent: "#6D3FD6", dark: "#7FA6FF" },
  { category: "Databases", name: "Databases", bg: "#FCE1D6", border: "#E9A88E", accent: "#A63D1A", dark: "#F5B142" },
  { category: "Tools, Testing & DevOps", name: "Tools, Testing & DevOps", bg: "#DFDDF7", border: "#A9A5E6", accent: "#4A42A6", dark: "#C38BFF" },
];
