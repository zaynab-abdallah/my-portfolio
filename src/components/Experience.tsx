import type { CSSProperties } from "react";
import { ArrowLeftRight, Atom, Database, Lock, PanelTop, Upload } from "lucide-react";
import BentoCard from "@/components/zine/BentoCard";
import SectionHeading from "@/components/zine/SectionHeading";
import { experiences } from "@/data/experience";

// One icon per highlight, in the order of data/experience.ts
const ICONS = [PanelTop, Atom, Lock, ArrowLeftRight, Database, Upload];

/** Independent project work, one card per entry: the role on one side, what it involved on the other. */
const Experience = () => (
  <section data-zn id="experience" aria-labelledby="experience-title" className="zn-section zn-xp">
    <div className="zn-wrap">
      <SectionHeading
        id="experience-title"
        kicker="Experience"
        title="Learning by building,"
        accent="independently."
        aside={<p className="zn-lead">Self-taught, hands-on work on my own projects.</p>}
      />

      <div className="zn-xp-list-wrap">
        {experiences.map((item, index) => (
          <BentoCard as="article" key={item.role} aria-labelledby={`experience-role-${index}`} className="zn-xp-card">
            <div>
              <span className="zn-when">{item.period}</span>
              <h3 id={`experience-role-${index}`}>{item.role}</h3>
              <p className="zn-org">{item.company}</p>
              <p className="zn-xp-desc">{item.description}</p>
            </div>
            <ul className="zn-highlights" aria-label={`${item.role}: highlights`}>
              {item.highlights.map((highlight, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <li key={highlight} style={{ "--n": i } as CSSProperties}>
                    <span aria-hidden="true" className="zn-icon">
                      <Icon className="h-5 w-5" />
                    </span>
                    {highlight}
                  </li>
                );
              })}
            </ul>
          </BentoCard>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
