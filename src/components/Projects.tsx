import { useState, type PointerEvent } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Columns2,
  Download,
  FileText,
  Heart,
  LayoutGrid,
  LineChart,
  MapPin,
  Search,
  ShoppingCart,
  Star,
  Sun,
  type LucideIcon,
} from "lucide-react";
import ApiExplorer from "@/components/zine/ApiExplorer";
import BentoCard from "@/components/zine/BentoCard";
import BookingSteps from "@/components/zine/BookingSteps";
import SectionHeading from "@/components/zine/SectionHeading";
import { projects, type Project } from "@/data/projects";
import { projectShowcase, type ProjectShowcase } from "@/data/project-showcase";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Projects as a bento of distinct cards: a tilting browser window, a booking flow, a feature
 * board, a cinema card and an API explorer. Facts, links and screenshots come from
 * data/projects.ts; which design each uses (and its short texts) from data/project-showcase.ts.
 * A project without an entry there still appears, as a plain full-width card.
 */

const FEATURE_ICONS: Record<string, LucideIcon> = {
  Categories: LayoutGrid,
  Search,
  "Product details": FileText,
  "Shopping cart": ShoppingCart,
  Favorites: Heart,
  "Hourly & daily forecasts": LineChart,
  Geolocation: MapPin,
  "Unit switching": ArrowLeftRight,
  "Favorite cities": Star,
  "City comparison": Columns2,
  "Current conditions": Sun,
};

const FILTERS = [
  { label: "All", tech: null },
  { label: "React", tech: "React" },
  { label: "Next.js", tech: "Next.js" },
  { label: "Vanilla JS", tech: "JavaScript" },
  { label: "Python", tech: "Python" },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="zn-pj-links">
    {project.liveUrl && (
      <a
        className="zn-link zn-link-main"
        href={project.liveUrl}
        {...external}
        aria-label={`Live demo, ${project.title} (opens in a new tab)`}
      >
        Live demo
        <ArrowUpRight aria-hidden="true" />
      </a>
    )}
    <a
      className={`zn-link ${project.liveUrl ? "zn-link-ghost" : "zn-link-main"}`}
      href={project.githubUrl}
      {...external}
      aria-label={`${project.liveUrl ? "Code" : "View code on GitHub"}, ${project.title} (opens in a new tab)`}
    >
      {project.liveUrl ? "Code" : "View code on GitHub"}
      {!project.liveUrl && <ArrowUpRight aria-hidden="true" />}
    </a>
  </div>
);

const Screenshot = ({ project }: { project: Project }) => (
  <img
    src={project.image}
    alt={`Screenshot of the ${project.title}`}
    width={project.imageWidth}
    height={project.imageHeight}
    loading="lazy"
    decoding="async"
  />
);

const Browser = ({ project }: { project: Project }) => (
  <div className="zn-browser">
    {project.liveUrl && (
      <div className="zn-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
      </div>
    )}
    <Screenshot project={project} />
  </div>
);

const Features = ({ names = [], className }: { names?: string[]; className: string }) => (
  <ul className={className} aria-label="Features">
    {names.map((name) => {
      const Icon = FEATURE_ICONS[name] ?? Star;
      return (
        <li key={name}>
          <Icon aria-hidden="true" />
          {name}
        </li>
      );
    })}
  </ul>
);

const Pills = ({ project }: { project: Project }) => (
  <ul className="zn-pills" aria-label={`Technologies used in ${project.title}`}>
    {project.tech.map((tech) => (
      <li key={tech} className="zn-pill">
        {tech}
      </li>
    ))}
  </ul>
);

/** The visual part of a card, which differs per design. */
const Body = ({ project, show }: { project: Project; show?: ProjectShowcase }) => {
  switch (show?.variant) {
    case "browser":
      return (
        <>
          <Browser project={project} />
          <ul className="zn-how" aria-label="How it works">
            {show.notes?.map((note) => (
              <li key={note.title}>
                <b>{note.title}</b>
                {note.text}
              </li>
            ))}
          </ul>
          <Features names={show.features} className="zn-feats" />
        </>
      );
    case "booking":
      return (
        <>
          <div className="zn-doc-shot">
            <Screenshot project={project} />
          </div>
          <BookingSteps steps={show.steps ?? []} />
        </>
      );
    case "features":
      return (
        <>
          <div className="zn-wx-shot">
            <Browser project={project} />
            {project.tech.includes("PWA") && (
              <span className="zn-pwa">
                <Download aria-hidden="true" />
                Installable PWA
              </span>
            )}
          </div>
          <Features names={show.features} className="zn-wx-feats" />
        </>
      );
    case "cinema":
      return (
        <>
          <div className="zn-film">
            <Screenshot project={project} />
          </div>
          <div
            className="zn-pipe"
            role="img"
            aria-label="How trending works: a search goes to the TMDB API, is recorded in Appwrite, and surfaces trending movies"
          >
            <span className="zn-pipe-node">Search</span>
            <span className="zn-wire" />
            <span className="zn-pipe-node">TMDB API</span>
            <span className="zn-wire zn-w2" />
            <span className="zn-pipe-node">Appwrite → Trending</span>
          </div>
          <p className="zn-caption">{show.caption}</p>
        </>
      );
    case "api":
      return (
        <>
          <ApiExplorer
            name={project.githubUrl.split("/").pop() ?? ""}
            endpoints={project.endpoints ?? []}
            notes={show.endpointNotes ?? {}}
          />
          <ul className="zn-api-extra">
            {show.notes?.map((note) => (
              <li key={note.title}>
                <b>{note.title}</b>
                {note.text}
              </li>
            ))}
          </ul>
        </>
      );
    default:
      return project.image ? <Browser project={project} /> : null;
  }
};

const Projects = () => {
  const [filter, setFilter] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();
  const liveCount = projects.filter((p) => p.liveUrl).length;
  const matching = projects.filter((p) => !filter || p.tech.includes(filter));

  // 3D tilt of the featured browser window (mouse only)
  const tilt = (e: PointerEvent<HTMLElement>) => {
    const frame = e.currentTarget.querySelector<HTMLElement>(".zn-browser");
    if (!frame || reduced || e.pointerType !== "mouse") return;
    const rect = frame.getBoundingClientRect();
    frame.style.setProperty("--ry", `${((e.clientX - rect.left) / rect.width - 0.5) * 10}deg`);
    frame.style.setProperty("--rx", `${-((e.clientY - rect.top) / rect.height - 0.5) * 8}deg`);
  };
  const untilt = (e: PointerEvent<HTMLElement>) => {
    const frame = e.currentTarget.querySelector<HTMLElement>(".zn-browser");
    frame?.style.setProperty("--rx", "0deg");
    frame?.style.setProperty("--ry", "0deg");
  };

  return (
    <section data-zn id="projects" aria-labelledby="projects-title" className="zn-section zn-projects">
      <div className="zn-wrap">
        <SectionHeading
          id="projects-title"
          kicker="Projects"
          title="Things I've built,"
          accent="end to end."
          meta={
            <p className="zn-meta">
              {projects.length} featured projects · {liveCount} live demos · all on GitHub
            </p>
          }
          aside={
            <div role="group" aria-label="Filter projects by technology" className="zn-chips">
              {FILTERS.map((f) => (
                <button key={f.label} type="button" aria-pressed={filter === f.tech} onClick={() => setFilter(f.tech)}>
                  {f.label}
                </button>
              ))}
            </div>
          }
        />
        <p className="sr-only" aria-live="polite">
          {filter ? `${matching.length} of ${projects.length} projects highlighted` : ""}
        </p>

        <div className="zn-pj-grid">
          {projects.map((project, index) => {
            const show = projectShowcase[project.title];
            const variant = show?.variant;
            const hit = !filter || project.tech.includes(filter);
            const titleId = `project-${index + 1}-title`;
            // The narrow booking card has its links at the bottom, under the technologies
            const linksBelow = variant === "booking";

            return (
              <BentoCard
                key={project.title}
                as="article"
                aria-labelledby={titleId}
                delay={index % 2 === 1 ? 120 : 0}
                className={`zn-pj ${variant ? `zn-pj-${variant}` : ""} ${hit ? (filter ? "is-match" : "") : "is-dim"}`}
                onPointerMove={variant === "browser" ? tilt : undefined}
                onPointerLeave={variant === "browser" ? untilt : undefined}
              >
                <div className="zn-pj-top">
                  <div>
                    <span className="zn-pj-no">
                      {String(index + 1).padStart(2, "0")}
                      {show ? ` · ${show.label}` : ""}
                    </span>
                    <h3 id={titleId}>{project.title}</h3>
                    {show?.subtitle && <p className="zn-pj-sub">{show.subtitle}</p>}
                  </div>
                  {!linksBelow && <ProjectLinks project={project} />}
                </div>

                <Body project={project} show={show} />

                <Pills project={project} />
                {linksBelow && <ProjectLinks project={project} />}
                <details className="zn-more">
                  <summary>Full description</summary>
                  <p>{project.description}</p>
                </details>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
