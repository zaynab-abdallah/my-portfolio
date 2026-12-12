import type { CSSProperties } from "react";
import { Code, BookOpen, Zap, Heart } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import ScrollFillText from "@/components/ScrollFillText";

/**
 * About, in three beats:
 * 1. A large statement (the lead paragraph) whose words light up as it scrolls into view.
 * 2. The supporting paragraphs as three short notes, each marked with a layer colour.
 * 3. The four working principles as tiles.
 * The text is unchanged; only the presentation is new.
 */

const STEP = 110; // ms between items that enter together
const stagger = (index: number) => Math.min(index, 3) * STEP;
const tone = (hue: number) => ({ "--h": hue }) as CSSProperties;

const statement =
  "I am a self-taught Full-Stack Developer with a strong foundation in HTML, CSS, and JavaScript. I build applications with React and Next.js, and I have spent the past two years learning by designing, building, and shipping my own projects.";

// Technologies in the statement, drawn in the accent colour once lit
const statementAccents = ["HTML", "CSS", "JavaScript", "React", "Next.js"];

// Same paragraphs as before; the short labels only name what each paragraph covers.
const notes = [
  {
    label: "How I build",
    dot: "bg-primary",
    text: "On the frontend, I focus on clean, readable code and responsive, user-friendly interfaces built from reusable components. On the backend, I have worked with Next.js API routes, user authentication with Kinde, and Appwrite as a cloud backend and database.",
  },
  {
    label: "Where it runs",
    dot: "bg-highlight",
    text: "My projects connect to real data through third-party APIs such as TMDB, Open-Meteo, and DummyJSON, and they are deployed on Vercel and GitHub Pages. All of them are available on GitHub.",
  },
  {
    label: "What's next",
    dot: "bg-data",
    text: "I am currently seeking an entry-level or junior full-stack developer role where I can grow professionally, gain real-world experience, and contribute to a collaborative team.",
  },
];

const highlights = [
  { icon: Code, hue: 250, title: "Clean Code", description: "I prioritize writing maintainable, readable, and scalable code." },
  { icon: Zap, hue: 191, title: "Performance", description: "I keep performance in mind, from load times to responsive layouts." },
  {
    icon: BookOpen,
    hue: 37,
    title: "Continuous Learning",
    description: "I keep growing by planning, building, and deploying independent projects from start to finish.",
  },
  { icon: Heart, hue: 320, title: "User-Centric", description: "I aim for interfaces that are intuitive and easy to use." },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="relative">
    <div className="section-container">
      <SectionHeader
        align="left"
        id="about-title"
        eyebrow="About Me"
        title="Building complete web applications, from interface to API"
        className="!mb-10 md:!mb-12"
      />

      {/* 1. Statement, lit word by word on scroll */}
      <ScrollFillText
        text={statement}
        accents={statementAccents}
        className="max-w-4xl text-balance font-display text-[clamp(1.5rem,1.05rem+1.9vw,2.5rem)] font-medium leading-[1.3] tracking-[-0.015em]"
      />

      {/* 2. Supporting notes */}
      <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10 lg:mt-20">
        {notes.map((note, index) => (
          <Reveal key={note.label} delay={stagger(index)} className="border-t border-border pt-5">
            <p className="flex items-center gap-2.5 font-mono text-eyebrow uppercase text-muted-foreground">
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${note.dot}`} />
              {note.label}
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">{note.text}</p>
          </Reveal>
        ))}
      </div>

      {/* 3. Principles (static tiles, not interactive) */}
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
        {highlights.map((item, index) => (
          <Reveal as="li" key={item.title} delay={stagger(index)} y={24} className="surface relative overflow-hidden p-6">
            <span aria-hidden="true" style={tone(item.hue)} className="tone absolute inset-x-0 top-0 h-[3px] bg-[color:var(--tone)]" />
            <span
              aria-hidden="true"
              style={tone(item.hue)}
              className="tone tone-soft flex h-11 w-11 items-center justify-center rounded-control text-[color:var(--tone)]"
            >
              <item.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-5 font-semibold text-foreground">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default About;
