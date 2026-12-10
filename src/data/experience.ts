export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Independent Full-Stack Developer",
    company: "Self-Taught / Personal Projects",
    period: "2025 – Present",
    description: "A self-taught developer building complete web applications, from responsive React and Next.js interfaces to API routes, authentication, and cloud backend services. Actively seeking an opportunity to start a professional career in web development.",
    highlights: [
      "Building responsive interfaces with HTML5, CSS3, JavaScript, and Tailwind CSS",
      "Developing React applications with reusable components, hooks, React Router, and the Context API",
      "Building a Next.js App Router application with API routes and Kinde authentication",
      "Integrating third-party REST APIs, including TMDB, Open-Meteo, and DummyJSON",
      "Using Appwrite as a backend service to store and query application data",
      "Deploying projects to Vercel and GitHub Pages, with automated deploys via GitHub Actions",
      "Seeking an entry-level role as a Junior Full-Stack Developer or a web development internship"
    ]
  }
];
