import { skillCategories } from "@/data/skills";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative bg-secondary/30">
      <div className="section-container">
        <SectionHeader
          id="skills-title"
          eyebrow="Skills"
          title="Technologies & Tools"
          description="The tools I use to build complete web applications, from the interface to the API"
        />

        {/*
          Bento grid without orphans: the first (largest) category spans two columns.
          md (2 cols): [1 1] [2 3] [4 5] · lg (3 cols): [1 1 2] [3 4 5]
        */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const headingId = `skills-category-${index}`;
            return (
              <Reveal
                key={category.title}
                delay={Math.min(index, 4) * 60}
                className={`surface p-6 lg:p-8 ${index === 0 ? "md:col-span-2" : ""}`}
              >
                <h3 id={headingId} className="mb-5 text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
                <ul aria-labelledby={headingId} className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <Badge variant="tagNeutral">{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
