import { useId, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ChevronDown, Database, LayoutTemplate, PlugZap, Server, Wrench, type LucideIcon } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { projects } from "@/data/projects";
import { skillUsage } from "@/data/skill-usage";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Skills as a "stack map". The areas are laid out in the order of the stack, top to bottom
 * (Frontend -> APIs & Integrations -> Backend -> Databases), joined by a pipe like the Hero's,
 * with "Tools, Testing & DevOps" as a rail alongside: they support every layer.
 *
 * Hovering, focusing or tapping a skill lights up the featured projects that actually use it
 * (src/data/skill-usage.ts), in a strip that stays in view while browsing.
 * Mobile: each area is a collapsible band (the first starts open).
 * Reduced motion: no slide-in, chip entrance or pipe drawing; everything is shown at once.
 */

interface AreaStyle {
  title: string;
  hue: number;
  layer: string;
  icon: LucideIcon;
}

const STACK: AreaStyle[] = [
  { title: "Frontend Development", hue: 250, layer: "Interface", icon: LayoutTemplate },
  { title: "APIs & Integrations", hue: 191, layer: "API", icon: PlugZap },
  { title: "Backend Development", hue: 212, layer: "API", icon: Server },
  { title: "Databases", hue: 37, layer: "Data", icon: Database },
];
const RAIL: AreaStyle = { title: "Tools, Testing & DevOps", hue: 290, layer: "Around the stack", icon: Wrench };

const byTitle = (title: string) => skillCategories.find((c) => c.title === title);
const toneStyle = (hue: number) => ({ "--h": hue }) as CSSProperties;

/** Short project names for the usage strip. */
const shortName = (title: string) => title.replace(/ (Platform|App)$/, "");

// Desktop layout (lg) or not, kept in sync with the viewport
const LG = "(min-width: 1024px)";
const subscribeLg = (onChange: () => void) => {
  const query = window.matchMedia(LG);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useIsDesktop = () => useSyncExternalStore(subscribeLg, () => window.matchMedia(LG).matches, () => true);

interface BandProps {
  area: AreaStyle;
  category: SkillCategory;
  index: number;
  desktop: boolean;
  open: boolean;
  onToggle: () => void;
  active: string | null;
  onPreview: (skill: string | null) => void;
  onPin: (skill: string) => void;
  rail?: boolean;
}

function Band({ area, category, index, desktop, open, onToggle, active, onPreview, onPin, rail = false }: BandProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [chipsRef, chipsInView] = useInView<HTMLUListElement>();
  const panelId = useId();
  const Icon = area.icon;
  const expanded = desktop || open;
  const containsActive = !!active && category.skills.includes(active);

  const header = (
    <>
      <span aria-hidden="true" className="tone tone-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-[color:var(--tone)]">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-foreground">{category.title}</span>
        <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
          {area.layer} · {category.skills.length} {category.skills.length === 1 ? "tool" : "tools"}
        </span>
      </span>
    </>
  );

  return (
    <Reveal
      as={rail ? "div" : "li"}
      x={prefersReducedMotion ? 0 : rail ? 24 : -24}
      y={0}
      delay={Math.min(index, 4) * 110}
      className="relative"
    >
      {/* Port on the pipe (stack bands only) */}
      {!rail && (
        <span
          aria-hidden="true"
          style={toneStyle(area.hue)}
          className={`skill-port tone absolute -left-[28px] top-7 sm:-left-[32px] ${containsActive ? "is-active" : ""}`}
        />
      )}

      <div
        style={toneStyle(area.hue)}
        className={`tone surface relative overflow-hidden transition-[border-color,box-shadow] duration-base ease-out-soft ${
          containsActive ? "border-[color:var(--tone)] shadow-card-hover" : ""
        }`}
      >
        <span aria-hidden="true" className={`absolute bg-[color:var(--tone)] ${rail ? "inset-x-0 top-0 h-[3px]" : "inset-y-0 left-0 w-[3px]"}`} />

        {desktop ? (
          <div className="flex items-center gap-3 px-5 pt-5 sm:px-6">{header}</div>
        ) : (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="flex w-full items-center gap-3 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6"
          >
            {header}
            <ChevronDown
              aria-hidden="true"
              className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-base ease-out-soft motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            />
          </button>
        )}

        <div id={panelId} className="expand-panel" data-open={expanded ? "true" : "false"} role="region" aria-label={category.title}>
          <div>
            <ul ref={chipsRef} className={`flex flex-wrap gap-2 px-5 pb-5 sm:px-6 ${desktop ? "pt-4" : "pt-1"}`}>
              {category.skills.map((skill, chipIndex) => {
                const count = skillUsage[skill]?.length ?? 0;
                const selected = active === skill;
                const animate = !prefersReducedMotion;
                return (
                  <li
                    key={skill}
                    style={animate ? { animationDelay: `${150 + Math.min(chipIndex, 10) * 45}ms` } : undefined}
                    className={animate ? (chipsInView ? "animate-chip-in" : "opacity-0") : ""}
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      // Preview on mouse hover and keyboard focus only; a tap (touch) pins instead,
                      // so the next tap can always clear it.
                      onPointerEnter={(e) => e.pointerType === "mouse" && onPreview(skill)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && onPreview(null)}
                      onFocus={(e) => e.currentTarget.matches(":focus-visible") && onPreview(skill)}
                      onBlur={() => onPreview(null)}
                      onClick={() => onPin(skill)}
                      style={toneStyle(area.hue + ((chipIndex % 4) - 1.5) * 6)}
                      className={`skill-chip tone inline-flex items-center gap-2 rounded-pill px-3.5 py-2 text-left text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                        selected ? "is-selected" : ""
                      }`}
                    >
                      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[color:var(--tone)]" />
                      {skill}
                      {count > 0 && (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          <span className="sr-only">, used in </span>
                          {count}
                          <span className="sr-only"> {count === 1 ? "project" : "projects"}</span>
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const Skills = () => {
  const desktop = useIsDesktop();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [preview, setPreview] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [openBands, setOpenBands] = useState<Set<string>>(() => new Set([STACK[0].title]));
  const [pipeRef, pipeInView] = useInView<HTMLDivElement>();

  const active = preview ?? pinned;
  const usedIn = active ? skillUsage[active] ?? [] : [];
  const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);
  const activeHue = [...STACK, RAIL].find((area) => byTitle(area.title)?.skills.includes(active ?? ""))?.hue ?? 250;

  const toggleBand = (title: string) =>
    setOpenBands((current) => {
      const next = new Set(current);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });

  const pin = (skill: string) => setPinned((current) => (current === skill ? null : skill));

  const bandProps = (area: AreaStyle, index: number) => {
    const category = byTitle(area.title);
    return category
      ? {
          area,
          category,
          index,
          desktop,
          open: openBands.has(area.title),
          onToggle: () => toggleBand(area.title),
          active,
          onPreview: setPreview,
          onPin: pin,
        }
      : null;
  };

  const railProps = bandProps(RAIL, STACK.length);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative">
      <div className="section-container relative">
        <SectionHeader
          id="skills-title"
          eyebrow="Skills"
          title="Technologies & Tools"
          description="The tools I use to build complete web applications, from the interface to the API"
        />

        {/* Usage strip: which projects use the skill in focus (stays in view while browsing) */}
        <div className="sticky top-[76px] z-20 mb-6 lg:top-[92px]">
          <div
            style={toneStyle(activeHue)}
            className="tone flex flex-col gap-3 rounded-card border border-border bg-background/85 px-4 py-3 shadow-card backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-5"
          >
            <p aria-live="polite" className="min-w-0 text-sm text-muted-foreground">
              {active ? (
                <>
                  <span className="font-semibold text-foreground">{active}</span>
                  {usedIn.length > 0
                    ? ` · used in ${usedIn.length} of ${projects.length} featured projects`
                    : " · not part of a featured project"}
                </>
              ) : (
                <>
                  <span className="font-semibold text-foreground">{totalSkills} technologies.</span> Hover or tap one to see
                  which projects use it.
                </>
              )}
            </p>
            <ul aria-label="Featured projects" className="flex flex-wrap gap-1.5">
              {projects.map((project) => {
                const lit = usedIn.includes(project.title);
                return (
                  <li
                    key={project.title}
                    className={`usage-pill rounded-pill border px-2.5 py-1 text-xs font-medium ${
                      lit ? "is-lit" : active ? "opacity-40" : ""
                    }`}
                  >
                    {shortName(project.title)}
                    {active && <span className="sr-only">{lit ? " (uses it)" : " (does not use it)"}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-6">
          {/* The stack: bands joined by a pipe */}
          <div ref={pipeRef} className="relative pl-8 sm:pl-10">
            <span aria-hidden="true" className="absolute bottom-10 left-[11px] top-9 w-[2px] rounded-pill bg-border sm:left-[15px]" />
            <span
              aria-hidden="true"
              className={`absolute bottom-10 left-[11px] top-9 w-[2px] origin-top rounded-pill bg-gradient-to-b from-primary via-highlight to-data sm:left-[15px] ${
                prefersReducedMotion ? "" : "transition-transform duration-[1600ms] ease-out-soft"
              } ${pipeInView || prefersReducedMotion ? "scale-y-100" : "scale-y-0"}`}
            />
            <ol aria-label="Skill areas, from interface to data" className="space-y-4">
              {STACK.map((area, index) => {
                const props = bandProps(area, index);
                return props ? <Band key={area.title} {...props} /> : null;
              })}
            </ol>
          </div>

          {/* Tools: alongside the whole stack; stays in view next to the bands on desktop */}
          {railProps && (
            <div className="lg:sticky lg:top-[164px] lg:self-start">
              <Band {...railProps} rail />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
