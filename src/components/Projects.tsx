import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ExternalLink, Github, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Projects as preview tiles with a details row.
 *
 * - Tiles: all the same size. The preview (screenshot, or for API projects a console-style
 *   panel of real endpoints), the project title, and a "View project" hint.
 * - Opening a tile expands a full-width details row directly below that tile's row
 *   (description, tech, links), so the grid never leaves an empty gap beside it.
 * - One project is open at a time; each has its own subtle tone (top line, glow, open ring).
 *
 * Layout: a centred flex-wrap of equal tiles (1 / 2 / 3 per row on mobile / md / lg), so an
 * incomplete last row is centred instead of leaving a hole. Tiles and the single details row
 * are placed with CSS `order` (tiles at even positions, the details row at the odd slot after
 * the open tile's row), computed per breakpoint so the panel lands under the right row. In the DOM the panel follows the open tile, so keyboard focus goes
 * tile → details → next tile.
 *
 * Interaction: tiles are real <button>s (click, tap, Enter, Space) with aria-expanded;
 * Escape or the close button collapses the details and returns focus to the tile.
 */

// Distinct but coordinated hues (violet, teal, cyan, indigo, orchid), matched by position.
const PROJECT_HUES = [258, 172, 192, 228, 288];
const COLLAPSE_MS = 500; // matches the .expand-panel transition

const toneStyle = (hue: number) => ({ "--h": hue }) as CSSProperties;

/** Index of the last tile in the same row as `index`, with `perRow` equal tiles per row. */
const rowEnd = (index: number, perRow: number) =>
  Math.min(Math.floor(index / perRow) * perRow + perRow - 1, projects.length - 1);

/** CSS order for a grid child: base (mobile), md and lg. See .grid-order in index.css. */
const orderStyle = (base: number, md: number, lg: number) => ({ "--o": base, "--o-md": md, "--o-lg": lg }) as CSSProperties;

/** Preview for projects without a screenshot: a console-style panel of real API routes. */
function ApiPreview({ project }: { project: Project }) {
  const endpoints = project.endpoints ?? [];
  return (
    <div className="flex aspect-[16/10] w-full flex-col bg-[hsl(228_20%_6%)] p-5 text-left font-mono text-[13px] leading-relaxed text-[hsl(220_9%_88%)] sm:p-6">
      <div className="mb-4 flex items-center gap-2 text-xs text-[hsl(214_8%_62%)]">
        <span className="h-2 w-2 rounded-full bg-[color:var(--tone)]" />
        {project.tech.slice(0, 2).join(" · ")} — REST API
      </div>
      <ul className="space-y-1.5">
        {/* Three routes: leaves the bottom free for the title / "View project" overlay */}
        {endpoints.slice(0, 3).map((endpoint) => (
          <li key={`${endpoint.method} ${endpoint.path}`} className="flex gap-3 truncate">
            <span className="w-12 shrink-0 font-semibold text-[color:var(--tone)]">{endpoint.method}</span>
            <span className="truncate">{endpoint.path}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const Projects = () => {
  // `active` = project whose details row is mounted; `open` = whether it is expanded.
  // Closing collapses first, then unmounts the row once the animation has finished.
  const [active, setActive] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();
  const prefersReducedMotion = usePrefersReducedMotion();
  const baseId = useId();
  const panelId = `${baseId}-details`;

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Expand on the frame after mounting, so the panel animates from collapsed to open.
  useEffect(() => {
    if (active === null) return;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    return () => cancelAnimationFrame(frame);
  }, [active]);

  // Once expanded, bring the details into view (they appear below the tile's row).
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(
      () => panelRef.current?.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion ? "instant" : "smooth" }),
      prefersReducedMotion ? 0 : COLLAPSE_MS + 20,
    );
    return () => window.clearTimeout(timer);
  }, [open, active, prefersReducedMotion]);

  const close = (returnFocus = false) => {
    const index = active;
    setOpen(false);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActive(null), prefersReducedMotion ? 0 : COLLAPSE_MS);
    if (returnFocus && index !== null) buttonRefs.current[index]?.focus();
  };

  const toggle = (index: number) => {
    window.clearTimeout(closeTimer.current);
    if (active === index) {
      // Same project: close it, or re-open it if it is still mid-collapse.
      if (open) close();
      else setOpen(true);
      return;
    }
    setOpen(false);
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && active !== null) {
      event.preventDefault();
      close(true);
    }
  };

  const activeProject = active !== null ? projects[active] : null;

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      <div className="section-container">
        <SectionHeader
          id="projects-title"
          eyebrow="Portfolio"
          title="Featured Projects"
          description="A selection of projects that showcase my skills and passion for development"
        />

        {/* Equal tiles: 1 / 2 / 3 per row; widths subtract the gaps (gap-6, lg:gap-8). */}
        <ul className="flex flex-wrap items-start justify-center gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const isOpen = active === index && open;
            const hue = PROJECT_HUES[index % PROJECT_HUES.length];

            return [
              <li
                key={project.title}
                style={orderStyle(index * 2, index * 2, index * 2)}
                className="grid-order w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <Reveal delay={(index % 3) * 90}>
                  <article
                    aria-label={project.title}
                    onKeyDown={onKeyDown}
                    style={toneStyle(hue)}
                    className={`tone surface surface-interactive relative overflow-hidden ${
                      isOpen ? "border-[color:var(--tone)] shadow-[0_0_0_1px_var(--tone),0_24px_48px_-24px_var(--tone)]" : ""
                    }`}
                  >
                    {/* Signature tone line across the top */}
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[color:var(--tone)] via-[color:var(--tone)] to-transparent" />

                    <button
                      ref={(el) => (buttonRefs.current[index] = el)}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={active === index ? panelId : undefined}
                      onClick={() => toggle(index)}
                      className="group relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt=""
                          width={project.imageWidth}
                          height={project.imageHeight}
                          loading="lazy"
                          decoding="async"
                          className="zoom-media block aspect-[16/10] w-full object-cover object-top"
                        />
                      ) : (
                        <div className="zoom-media">
                          <ApiPreview project={project} />
                        </div>
                      )}

                      {/* Overlay: shade from the bottom, title, and the hint */}
                      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[hsl(228_20%_5%/0.9)] via-[hsl(228_20%_5%/0.2)] to-transparent" />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                        <span className="min-w-0 truncate text-sm font-semibold text-[hsl(220_9%_96%/0.92)]">
                          {project.title}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-[hsl(220_9%_96%/0.25)] bg-[hsl(228_20%_5%/0.55)] px-3 py-1.5 text-xs font-medium text-[hsl(220_9%_96%)] backdrop-blur-sm">
                          {isOpen ? "Close" : "View project"}
                          <Plus
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 transition-transform duration-base ease-out-soft ${isOpen ? "rotate-45" : "group-hover:rotate-90"}`}
                          />
                        </span>
                      </span>
                    </button>
                  </article>
                </Reveal>
              </li>,

              // Details row: only for the active project, placed after its tile's row
              active === index && activeProject && (
                <li
                  key={`${project.title}-details`}
                  style={{
                    ...orderStyle(index * 2 + 1, rowEnd(index, 2) * 2 + 1, rowEnd(index, 3) * 2 + 1),
                    ...toneStyle(hue),
                  }}
                  // Full row. Negative top margin cancels the row gap while collapsed; the gap
                  // is re-created inside the panel (pt-*), so it opens and closes smoothly.
                  className="grid-order tone w-full -mt-6 lg:-mt-8"
                >
                  <div
                    ref={panelRef}
                    id={panelId}
                    role="region"
                    aria-labelledby={`${panelId}-title`}
                    data-open={open}
                    onKeyDown={onKeyDown}
                    className="expand-panel"
                  >
                    <div className="pt-6 lg:pt-8">
                      <div className="surface relative overflow-hidden border-[color:var(--tone)]">
                        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[color:var(--tone)] to-transparent" />
                        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12 lg:p-10">
                          {/* Story */}
                          <div className="min-w-0">
                            <h3 id={`${panelId}-title`} className="font-display text-h3 font-semibold text-foreground">
                              {activeProject.title}
                            </h3>
                            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{activeProject.description}</p>
                          </div>

                          {/* Stack and links */}
                          <div className="min-w-0 lg:border-l lg:border-border lg:pl-10">
                            <p className="font-mono text-eyebrow uppercase text-muted-foreground">Built with</p>
                            <ul aria-label={`Technologies used in ${activeProject.title}`} className="mt-3 flex flex-wrap gap-2">
                              {activeProject.tech.map((tech) => (
                                <li key={tech}>
                                  <Badge variant="tag">{tech}</Badge>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-6 flex flex-wrap gap-3">
                              {activeProject.liveUrl && (
                                <Button variant="brandOutline" size="sm" asChild>
                                  <a
                                    href={activeProject.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Live Demo, ${activeProject.title} (opens in a new tab)`}
                                  >
                                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                    Live Demo
                                  </a>
                                </Button>
                              )}
                              {/* Without a live demo, Code is the main action, so it gets the outlined style */}
                              <Button variant={activeProject.liveUrl ? "ghost" : "brandOutline"} size="sm" asChild>
                                <a
                                  href={activeProject.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Code, ${activeProject.title} source on GitHub (opens in a new tab)`}
                                >
                                  <Github className="h-4 w-4" aria-hidden="true" />
                                  Code
                                </a>
                              </Button>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => close(true)}
                          aria-label={`Close ${activeProject.title} details`}
                          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-control text-muted-foreground transition-colors duration-base hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ),
            ];
          })}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
