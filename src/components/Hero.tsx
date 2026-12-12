import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { socialLinks } from "@/data/social";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import HeroStack from "@/components/HeroStack";

const Hero = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  // "instant" (not "auto") because html has a global scroll-behavior: smooth.
  const scrollBehavior: ScrollBehavior = prefersReducedMotion ? "instant" : "smooth";

  // Staggered entrance: text slides in from the left (the stack assembles itself on the right).
  // Skipped entirely (content visible at once) under reduced motion.
  const enter = (delay = "") => (prefersReducedMotion ? "" : `animate-enter-left ${delay}`);

  // Scroll to a section and move keyboard focus to its heading (same behavior as the navbar links),
  // so the next Tab continues inside that section and screen readers announce where the user landed.
  const goToSection = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: scrollBehavior });
    const target = document.getElementById(section.getAttribute("aria-labelledby") ?? "") ?? section;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.style.outline = "none";
    target.focus({ preventScroll: true });
  };

  const scrollToProjects = () => goToSection("projects");

  const scrollToContact = () => goToSection("contact");

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-28 pb-section lg:flex lg:min-h-[100svh] lg:items-center lg:pt-32"
    >
      {/* Light from the three layers: violet, cyan and amber washes (static under reduced motion) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
        {/* Light theme only: layered blush / lavender / lilac wash (hidden in the dark theme) */}
        <div className="hero-wash absolute inset-0" />
        <div className="glow-drift absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="glow-drift absolute bottom-[-20%] right-[25%] h-[420px] w-[420px] rounded-full bg-data/10 blur-[110px] [animation-delay:-5s]" />
        <div className="glow-drift absolute left-[-15%] top-[30%] h-[420px] w-[420px] rounded-full bg-highlight/10 blur-[110px] [animation-delay:-9s]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-8">
          {/* Text column (first in reading order) */}
          <div>
            {/* Status badge */}
            <Badge variant="status" className={`mb-6 ${enter()}`}>
              <span className="h-2 w-2 rounded-full bg-green-500 motion-safe:animate-pulse" aria-hidden="true" />
              Available for new opportunities
            </Badge>

            {/* Name */}
            <h1
              id="hero-title"
              className={`text-balance font-display text-display font-semibold text-foreground ${enter("animation-delay-100")}`}
            >
              Hi, I'm{" "}
              {/* Solid colour on purpose: gradient-clipped text (background-clip: text) can fail
                  to paint inside an animated element in some browsers/GPUs, hiding the name. */}
              <span className="inline-block text-primary">Zaynab Shaltout</span>
            </h1>

            {/* Title */}
            <p className={`mt-4 text-lead font-medium text-foreground/80 ${enter("animation-delay-200")}`}>
              Full-Stack Developer | React, Next.js, Python &amp; FastAPI
            </p>

            {/* Description (technologies limited to those used in published projects) */}
            <p className={`mt-6 max-w-xl text-lead text-muted-foreground ${enter("animation-delay-300")}`}>
              I build complete web applications, from responsive React and Next.js interfaces
              to REST APIs with Python, FastAPI, and PostgreSQL, including authentication and
              automated tests. I care about clean code and products that are simple and pleasant to use.
            </p>

            {/* CTAs */}
            <div className={`mt-10 flex flex-col gap-3 sm:flex-row sm:items-center ${enter("animation-delay-400")}`}>
              <Button variant="brand" size="lg" className="w-full sm:w-auto" onClick={scrollToProjects}>
                View Projects
                <ArrowDown className="ml-1 h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="brandOutline" size="lg" className="w-full sm:w-auto" onClick={scrollToContact}>
                Contact Me
              </Button>
            </div>

            {/* Social links */}
            <div className={`mt-10 flex items-center gap-3 ${enter("animation-delay-500")}`}>
              {socialLinks.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-control border border-border bg-secondary/50 text-muted-foreground transition-[color,background-color,border-color] duration-base ease-out-soft hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-label={isExternal ? `${link.label} (opens in a new tab)` : link.label}
                  >
                    <link.icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* The full stack, in 3D (after the text on mobile) */}
          <HeroStack className="-mx-6 sm:mx-0" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
