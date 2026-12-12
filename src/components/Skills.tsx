import { useState, type CSSProperties } from "react";
import SectionHeading from "@/components/zine/SectionHeading";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { skillUsage } from "@/data/skill-usage";
import { skillCells, skillFamilies, type SkillFamily } from "@/data/skill-table";

/**
 * Skills as a "periodic table": one element per technology, coloured by family.
 * The number and dots show how many (and which) featured projects use it (data/skill-usage.ts).
 * Picking a project lights up its stack; hovering, focusing or tapping an element describes it.
 */

/** Short project names for the picker and the dots note. */
const shortName = (title: string) => title.replace(/ (Platform|App|Appointment App)$/, "");
const twoLetters = (title: string) =>
  ({ "E-Commerce Platform": "Ec", "Doctor Appointment App": "Da", "Weather App": "We", "Movies App": "Mv", "FastAPI Blog": "Fb" })[title] ??
  title.slice(0, 2);

const familyStyle = (family: SkillFamily) =>
  ({ "--bg": family.bg, "--bd": family.border, "--ac": family.accent, "--dk": family.dark }) as CSSProperties;

const elements = skillFamilies.flatMap((family) =>
  (skillCategories.find((c) => c.title === family.category)?.skills ?? []).map((name) => ({
    name,
    family,
    symbol: skillCells[name]?.symbol ?? name.slice(0, 2),
    cell: skillCells[name],
    usedIn: skillUsage[name] ?? [],
  })),
);

const Skills = () => {
  const [project, setProject] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  const focus = elements.find((e) => e.name === (hover ?? pinned));
  const total = elements.length;
  const litCount = project ? elements.filter((e) => e.usedIn.includes(project)).length : 0;

  const detail = focus
    ? {
        symbol: focus.symbol,
        kicker: focus.family.name,
        title: focus.name,
        text: focus.usedIn.length ? `Used in ${focus.usedIn.join(", ")}.` : "Not tied to one of the featured projects.",
      }
    : project
      ? {
          symbol: twoLetters(project),
          kicker: "Featured project",
          title: project,
          text: `${litCount} of the ${total} elements light up for this project. Hover any element for details.`,
        }
      : {
          symbol: String(total),
          kicker: "Hover, focus or tap an element",
          title: `${total} technologies, ${skillFamilies.length} families`,
          text: "Each element shows how many featured projects use it, and the dots show which. Pick a project above to light up its stack.",
        };

  const pick = (title: string | null) => {
    setProject(title);
    setPinned(null);
  };

  return (
    <section data-zn id="skills" aria-labelledby="skills-title" className="zn-section zn-skills">
      <div className="zn-wrap">
        <SectionHeading
          id="skills-title"
          kicker="Skills"
          title="The periodic table"
          accent="of my stack"
          aside={
            <div role="group" aria-label="Show the elements a project uses" className="zn-chips">
              <button type="button" aria-pressed={project === null} onClick={() => pick(null)}>
                All
              </button>
              {projects.map((p) => (
                <button key={p.title} type="button" aria-pressed={project === p.title} onClick={() => pick(p.title)}>
                  {shortName(p.title)}
                </button>
              ))}
            </div>
          }
        />

        <div className="zn-table">
          <div className="zn-detail" aria-live="polite">
            <div
              aria-hidden="true"
              className="zn-big"
              data-family={focus ? "" : undefined}
              data-lit={!focus && project ? "" : undefined}
              style={focus ? familyStyle(focus.family) : undefined}
            >
              {detail.symbol}
            </div>
            <div>
              <p className="zn-detail-kicker" data-family={focus ? "" : undefined} style={focus ? familyStyle(focus.family) : undefined}>
                {detail.kicker}
              </p>
              <p className="zn-detail-title">{detail.title}</p>
              <p className="zn-detail-desc">{detail.text}</p>
            </div>
          </div>

          <div aria-hidden="true" className="zn-key">
            <span>projects ↗</span>
            <b>Sy</b>
            <span>used in ●●○○○</span>
          </div>

          {elements.map((element) => {
            const count = element.usedIn.length;
            const on = !project || element.usedIn.includes(project);
            return (
              <button
                key={element.name}
                type="button"
                className={`zn-tile ${project ? (on ? "is-lit" : "is-off") : ""} ${focus?.name === element.name ? "is-focus" : ""}`}
                style={
                  {
                    ...familyStyle(element.family),
                    "--col": element.cell?.column,
                    "--row": element.cell?.row,
                  } as CSSProperties
                }
                aria-label={`${element.name}, ${element.family.name}, ${
                  count ? `used in ${count} featured project${count > 1 ? "s" : ""}` : "not tied to a featured project"
                }${project ? (on ? `, part of ${project}` : `, not part of ${project}`) : ""}`}
                aria-pressed={pinned === element.name}
                // Preview on mouse hover and keyboard focus only; a tap (touch) pins instead,
                // so the next tap can always clear it.
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(element.name)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHover(element.name)}
                onBlur={() => setHover(null)}
                onClick={() => setPinned((current) => (current === element.name ? null : element.name))}
              >
                <span className="zn-tile-count">{count || "·"}</span>
                <span className="zn-tile-sym">{element.symbol}</span>
                <span className="zn-tile-name">{element.name.replace(/ \(.*\)$/, "")}</span>
                <span aria-hidden="true" className="zn-tile-dots">
                  {projects.map((p) => (
                    <i key={p.title} data-on={element.usedIn.includes(p.title) ? "" : undefined} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        <ul aria-label="Families" className="zn-legend">
          {skillFamilies.map((family) => (
            <li key={family.name}>
              <span aria-hidden="true" className="zn-swatch" style={familyStyle(family)} />
              {family.name}
              <span className="zn-legend-count">{elements.filter((e) => e.family === family).length}</span>
            </li>
          ))}
          <li className="zn-legend-note">Dots: {projects.map((p) => shortName(p.title)).join(" · ")}</li>
        </ul>
      </div>
    </section>
  );
};

export default Skills;
