import { useEffect, useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { experiences, type ExperienceItem } from "@/data/experience";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Timeline whose line draws as the reader scrolls. Each highlight is a node on the line
 * and appears when the drawn line reaches it, so items reveal in order.
 *
 * The progress only moves forward (scrolling back up does not "undraw" it).
 * Updates are batched with requestAnimationFrame and written straight to the DOM
 * (a CSS variable and data attributes), so scrolling never re-renders React.
 * Reduced motion: the line is fully drawn and every node is visible from the start.
 */
function Timeline({ item, index }: { item: ExperienceItem; index: number }) {
  const listRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const titleId = `experience-role-${index}`;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const showAll = () => {
      list.style.setProperty("--progress", "1");
      nodeRefs.current.forEach((node) => node?.setAttribute("data-reached", "true"));
    };
    if (prefersReducedMotion) {
      showAll();
      return;
    }

    let progress = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      // The line's tip follows a point 70% down the viewport.
      const drawn = Math.min(Math.max(window.innerHeight * 0.7 - rect.top, 0), rect.height);
      progress = Math.max(progress, rect.height ? drawn / rect.height : 1);
      list.style.setProperty("--progress", progress.toFixed(4));
      const tip = progress * rect.height;
      nodeRefs.current.forEach((node) => {
        if (node && node.offsetTop + 12 <= tip) node.setAttribute("data-reached", "true");
      });
      if (progress >= 1) stop();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      stop();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [prefersReducedMotion]);

  return (
    <article aria-labelledby={titleId} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      {/* Role summary: slides in from the left, stays in view while the timeline scrolls (lg) */}
      <Reveal x={-32} y={0} className="lg:col-span-5">
        <div className="surface p-6 md:p-8 lg:sticky lg:top-28">
          <h3 id={titleId} className="font-display text-h3 font-semibold text-foreground">
            {item.role}
          </h3>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Briefcase className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {item.company}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {item.period}
            </span>
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{item.description}</p>
        </div>
      </Reveal>

      {/* Highlights as timeline nodes */}
      <ol ref={listRef} aria-label={`${item.role}: highlights`} className="relative space-y-6 lg:col-span-7">
        {/* Track and drawn line (decorative) */}
        <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-border" />
        <span
          aria-hidden="true"
          className="timeline-progress absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-primary to-highlight"
        />

        {item.highlights.map((highlight, nodeIndex) => (
          <li
            key={highlight}
            ref={(el) => (nodeRefs.current[nodeIndex] = el)}
            className="timeline-node relative pl-10"
          >
            <span
              aria-hidden="true"
              className="timeline-dot absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card font-mono text-[10px] text-muted-foreground"
            />
            <div className="surface px-5 py-4">
              <p className="font-mono text-xs text-muted-foreground">{String(nodeIndex + 1).padStart(2, "0")}</p>
              <p className="mt-1 leading-relaxed text-foreground/90">{highlight}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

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

        <div className="space-y-20">
          {experiences.map((item, index) => (
            <Timeline key={item.role} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
