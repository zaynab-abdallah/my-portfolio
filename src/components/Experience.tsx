import { Briefcase, Calendar } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { experiences } from "@/data/experience";

const Experience = () => {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-secondary/30">
      <div className="section-container">
        <SectionHeader
          id="experience-title"
          eyebrow="Experience"
          title="Professional Path"
          description="Continuous learning and skill development through personal projects and hands-on practice"
        />

        <ol className="mx-auto max-w-3xl space-y-6">
          {experiences.map((exp, index) => {
            const titleId = `experience-role-${index}`;
            return (
              <li key={exp.role}>
                <Reveal as="article" aria-labelledby={titleId} className="surface p-6 md:p-8">
                  <h3 id={titleId} className="text-xl font-semibold text-foreground lg:text-2xl">
                    {exp.role}
                  </h3>

                  {/* Context and period */}
                  <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Briefcase className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {exp.period}
                    </span>
                  </p>

                  <p className="mt-5 leading-relaxed text-muted-foreground">{exp.description}</p>

                  {/* Highlights: two columns from md */}
                  <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-x-8">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
