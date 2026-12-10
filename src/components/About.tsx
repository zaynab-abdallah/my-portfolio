import { Code, BookOpen, Zap, Heart } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "I prioritize writing maintainable, readable, and scalable code."
    },
    {
      icon: Zap,
      title: "Performance",
      description: "I keep performance in mind, from load times to responsive layouts."
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description: "I keep growing by planning, building, and deploying independent projects from start to finish."
    },
    {
      icon: Heart,
      title: "User-Centric",
      description: "I aim for interfaces that are intuitive and easy to use."
    }
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative">
      <div className="section-container">
        <SectionHeader
          align="left"
          id="about-title"
          eyebrow="About Me"
          title="Building complete web applications, from interface to API"
        />

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text: lead paragraph, then supporting paragraphs */}
          <Reveal className="max-w-xl space-y-5 lg:col-span-7">
            <p className="text-lead text-foreground/90">
              I am a self-taught Full-Stack Developer with a strong foundation in HTML, CSS, and JavaScript. I build applications with React and Next.js, and I have spent the past two years learning by designing, building, and shipping my own projects.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              On the frontend, I focus on clean, readable code and responsive, user-friendly interfaces built from reusable components. On the backend, I have worked with Next.js API routes, user authentication with Kinde, and Appwrite as a cloud backend and database.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              My projects connect to real data through third-party APIs such as TMDB, Open-Meteo, and DummyJSON, and they are deployed on Vercel and GitHub Pages. All of them are available on GitHub.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              I am currently seeking an entry-level or junior full-stack developer role where I can grow professionally, gain real-world experience, and contribute to a collaborative team.
            </p>
          </Reveal>

          {/* Highlights: one static panel, four rows (not interactive, so no hover lift) */}
          <Reveal as="ul" delay={100} className="surface divide-y divide-border lg:col-span-5">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-4 p-5 sm:p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
