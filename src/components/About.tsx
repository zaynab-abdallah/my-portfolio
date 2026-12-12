import type { CSSProperties, ReactNode } from "react";
import { AlignLeft, ArrowRight, Code, CloudUpload, Heart, RefreshCw, Star, User, Zap, type LucideIcon } from "lucide-react";
import BentoCard from "@/components/zine/BentoCard";
import CountUp from "@/components/zine/CountUp";
import SectionHeading from "@/components/zine/SectionHeading";
import Typewriter from "@/components/zine/Typewriter";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { useSectionLink } from "@/lib/go-to-section";
import portrait from "@/img/WhatsApp Image 2026-10-16 at 12.59.10 AM.jpeg";

const WORDS = ["interfaces", "APIs", "full-stack apps"];

// Two rows of technology names that drift past the skill count (all listed in data/skills.ts)
const MARQUEE = [
  ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion", "Vite"],
  ["FastAPI", "PostgreSQL", "Appwrite", "Docker", "Pytest", "Vercel"],
];

const PRINCIPLES = [
  { icon: AlignLeft, title: "Clean Code", text: "I prioritize writing maintainable, readable, and scalable code." },
  { icon: Zap, title: "Performance", text: "I keep performance in mind, from load times to responsive layouts." },
  {
    icon: RefreshCw,
    title: "Continuous Learning",
    text: "I keep growing by planning, building, and deploying independent projects from start to finish.",
  },
  { icon: Heart, title: "User-Centric", text: "I aim for interfaces that are intuitive and easy to use." },
];

const Label = ({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) => (
  <p className="zn-label">
    <span aria-hidden="true" className="zn-icon">
      <Icon className="h-5 w-5" />
    </span>
    {children}
  </p>
);

// Syntax colouring for the decorative code window
const K = ({ children }: { children: ReactNode }) => <span className="zn-tk">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="zn-tp">{children}</span>;
const Strings = ({ items }: { items: string[] }) => (
  <>
    {items.map((item, i) => (
      <span key={item}>
        <span className="zn-ts">"{item}"</span>
        {i < items.length - 1 && (
          <>
            <P>,</P>{" "}
          </>
        )}
      </span>
    ))}
  </>
);
const Line = ({ i, children }: { i: number; children: ReactNode }) => (
  <span className="zn-ln" style={{ "--i": i } as CSSProperties}>
    {children}
  </span>
);

const About = () => {
  const goTo = useSectionLink();
  const skillCount = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

  return (
    <section data-zn id="about" aria-labelledby="about-title" className="zn-section zn-about">
      <div className="zn-wrap">
        <SectionHeading
          id="about-title"
          kicker="About me"
          title="Building the web,"
          accent="front to back."
          aside={
            <p className="zn-lead">
              A self-taught Full-Stack Developer who learns by designing, building and shipping real projects.
            </p>
          }
        />

        <div className="zn-bento">
          <BentoCard as="article" className="zn-intro">
            <span aria-hidden="true" className="zn-aurora zn-a1" />
            <span aria-hidden="true" className="zn-aurora zn-aurora-2 zn-a2" />
            <Label icon={User}>Who I am</Label>
            <h3>
              What I build:
              <br />
              <Typewriter words={WORDS} className="zn-grad-text" />
              <span className="sr-only">interfaces, APIs and full-stack apps</span>
            </h3>
            <p className="zn-statement">
              I am a self-taught Full-Stack Developer with a strong foundation in <b>HTML, CSS, and JavaScript</b>. I
              build applications with <b>React and Next.js</b>, and I have spent the past two years learning by
              designing, building, and shipping my own projects.
            </p>
          </BentoCard>

          <BentoCard as="figure" className="zn-photo" delay={120}>
            <img src={portrait} alt="Portrait of Zaynab Shaltout" loading="lazy" decoding="async" />
            <span aria-hidden="true" className="zn-shade" />
            <figcaption>
              <b>Zaynab Shaltout</b>
              <span>
                <i aria-hidden="true" className="zn-dot" />
                Open to junior full-stack roles
              </span>
            </figcaption>
          </BentoCard>

          <BentoCard className="zn-stat zn-years" delay={160}>
            <div>
              <CountUp to={2} className="zn-num zn-grad-text" />
              <p className="zn-stat-label">years learning by designing, building and shipping</p>
            </div>
            <div aria-hidden="true">
              <div className="zn-track">
                <i />
              </div>
              <div className="zn-track-labels">
                <span>HTML &amp; CSS</span>
                <span>Full-stack</span>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="zn-stat zn-proj" delay={220}>
            <div>
              <CountUp to={projects.length} className="zn-num zn-grad-text" />
              <p className="zn-stat-label">featured projects, all on GitHub</p>
            </div>
            <div aria-hidden="true" className="zn-fan">
              {projects
                .filter((project) => project.image)
                .slice(0, 4)
                .map((project) => (
                  <img key={project.title} src={project.image} alt="" loading="lazy" decoding="async" />
                ))}
            </div>
          </BentoCard>

          <BentoCard className="zn-stat zn-tech" delay={280}>
            <div>
              <CountUp to={skillCount} className="zn-num zn-grad-text" />
              <p className="zn-stat-label">technologies across my stack</p>
            </div>
            <div aria-hidden="true" className="zn-marquee">
              {MARQUEE.map((row) => (
                <div key={row[0]}>
                  {[...row, ...row].map((name, i) => (
                    <span key={i}>{name}</span>
                  ))}
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard as="article" className="zn-code">
            <Label icon={Code}>How I build</Label>
            {/* Decorative: the paragraph below says the same in words */}
            <div aria-hidden="true" className="zn-window">
              <div className="zn-window-bar">
                <i />
                <i />
                <i />
                <span>how-i-build.ts</span>
              </div>
              <pre>
                <Line i={0}>
                  <K>const</K> <span className="zn-tv">zaynab</span> <P>= {"{"}</P>
                </Line>
                <Line i={1}>
                  {"  "}frontend<P>:</P> <P>[</P>
                  <Strings items={["React", "Next.js", "Tailwind CSS"]} />
                  <P>],</P>
                </Line>
                <Line i={2}>
                  {"  "}backend<P>:</P>
                  {"  "}
                  <P>[</P>
                  <Strings items={["Python", "FastAPI"]} />
                  <P>,</P>
                </Line>
                <Line i={3}>
                  {"             "}
                  <Strings items={["Next.js API Routes", "Kinde Auth", "Appwrite"]} />
                  <P>],</P>
                </Line>
                <Line i={4}>
                  {"  "}focus<P>:</P>
                  {"    "}
                  <Strings items={["clean, readable, reusable components"]} />
                  <P>,</P>
                </Line>
                <Line i={5}>
                  <P>{"};"}</P>
                </Line>
              </pre>
            </div>
            <p className="zn-text">
              On the frontend, I focus on clean, readable code and responsive, user-friendly interfaces built from
              reusable components. On the backend, I have worked with Next.js API routes, user authentication with Kinde,
              and Appwrite as a cloud backend and database. I have also built a blog REST API with Python, FastAPI, and
              PostgreSQL, with JWT authentication and Pytest tests.
            </p>
          </BentoCard>

          <BentoCard as="article" className="zn-flow" delay={100}>
            <Label icon={CloudUpload}>Where it runs</Label>
            <div aria-hidden="true" className="zn-diagram">
              <div className="zn-col">
                <small>Real data</small>
                <span className="zn-node">TMDB</span>
                <span className="zn-node">Open-Meteo</span>
                <span className="zn-node">DummyJSON</span>
              </div>
              <span className="zn-wire" />
              <div className="zn-hub">
                My
                <br />
                apps
              </div>
              <span className="zn-wire zn-w2" />
              <div className="zn-col">
                <small>Deployed on</small>
                <span className="zn-node">Vercel</span>
                <span className="zn-node">GitHub Pages</span>
                <span className="zn-node">Code on GitHub</span>
              </div>
            </div>
            <p className="zn-text">
              Several of my projects connect to real data through third-party APIs such as TMDB, Open-Meteo, and
              DummyJSON. The live demos are deployed on Vercel and GitHub Pages, and all five projects are on GitHub.
            </p>
          </BentoCard>

          <BentoCard as="article" className="zn-princ">
            <Label icon={Star}>How I work</Label>
            <ul className="zn-pgrid">
              {PRINCIPLES.map((item) => (
                <li key={item.title} className="zn-pitem">
                  <span aria-hidden="true" className="zn-icon">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </BentoCard>

          <BentoCard as="article" className="zn-next" delay={120}>
            <span aria-hidden="true" className="zn-aurora" />
            <div>
              <Label icon={ArrowRight}>What's next</Label>
              <p className="zn-text">
                I am currently seeking an entry-level or junior full-stack developer role where I can grow
                professionally, gain real-world experience, and contribute to a collaborative team.
              </p>
            </div>
            <a href="#skills" onClick={(e) => goTo(e, "skills")}>
              See my skills <span aria-hidden="true">→</span>
            </a>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

export default About;
