export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Core Technologies",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "HTML5 / CSS3", level: 95 },
    ]
  },
  {
    title: "UI & Styling",
    skills: [
      { name: "Tailwind CSS", level: 95 },
      { name: "Styled Components", level: 85 },
      { name: "Framer Motion", level: 80 },
      { name: "Figma to Code", level: 85 },
      { name: "Responsive Design", level: 95 },
    ]
  },
  {
    title: "Engineering Practices",
    skills: [
      { name: "Testing (Jest, RTL)", level: 85 },
      { name: "CI/CD", level: 80 },
      { name: "Performance Optimization", level: 85 },
      { name: "Accessibility (a11y)", level: 85 },
      { name: "Code Review", level: 90 },
    ]
  },
  {
    title: "Tools & Ecosystem",
    skills: [
      { name: "Git / GitHub", level: 95 },
      { name: "VS Code", level: 95 },
      { name: "Vite / Webpack", level: 85 },
      { name: "REST APIs / GraphQL", level: 85 },
      { name: "Vercel / Netlify", level: 90 },
    ]
  }
];
