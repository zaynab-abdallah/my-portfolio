import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative">
      <div className="section-container">
        <SectionHeader
          id="projects-title"
          eyebrow="Portfolio"
          title="Featured Projects"
          description="A selection of projects that showcase my skills and passion for development"
        />

        {/* 2×2 grid from md, single column on mobile */}
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const titleId = `project-title-${index}`;
            return (
              <Reveal
                as="article"
                key={project.title}
                aria-labelledby={titleId}
                delay={(index % 2) * 80}
                className="surface flex flex-col overflow-hidden"
              >
                {/* Screenshot at its natural aspect ratio (never cropped) */}
                <div className="border-b border-border bg-secondary">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <h3 id={titleId} className="text-xl font-semibold text-foreground lg:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

                  {/* Tech stack */}
                  <ul aria-label={`Technologies used in ${project.title}`} className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li key={tech}>
                        <Badge variant="tag">{tech}</Badge>
                      </li>
                    ))}
                  </ul>

                  {/* Links (pushed to the bottom so buttons line up across a row) */}
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <Button variant="brandOutline" size="sm" asChild>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live Demo, ${project.title} (opens in a new tab)`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Code, ${project.title} source on GitHub (opens in a new tab)`}
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
