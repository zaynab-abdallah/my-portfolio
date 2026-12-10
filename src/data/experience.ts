export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Front-End Developer",
    company: "Self-Taught / Personal Projects",
    period: "2025 – Present",
    description: "A self-taught Front-End Developer focused on building a strong foundation in HTML, CSS, and JavaScript, with hands-on experience using React and Vanilla JavaScript. Actively seeking a suitable opportunity to start a professional career in frontend development.",
    highlights: [
      "Solid understanding of HTML5 and CSS3 with a focus on responsive design",
      "Working with JavaScript to build interactive user interfaces and handle DOM manipulation",
      "Building frontend applications using React and creating reusable components",
      "Applying core React concepts such as State & Props, Components, and Hooks (useState, useEffect)",
      "Developing multiple frontend projects and publishing them on GitHub",
      "Committed to continuous learning through courses and practical experimentation",
      "Seeking an entry-level role as a Junior Front-End Developer or a frontend internship"
    ]
  }
];
