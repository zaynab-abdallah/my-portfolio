import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { socialLinks } from "@/data/social";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import profilePhoto from "@/img/WhatsApp Image 2026-10-16 at 12.59.10 AM.jpeg";

const Hero = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  // "instant" (not "auto") because html has a global scroll-behavior: smooth.
  const scrollBehavior: ScrollBehavior = prefersReducedMotion ? "instant" : "smooth";

  // Short staggered entrance; skipped entirely (content visible at once) under reduced motion.
  const enter = (delay = "") => (prefersReducedMotion ? "" : `opacity-0 animate-fade-in-up ${delay}`);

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
      {/* Subtle grid pattern, faded towards the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Single faint glow behind the photo side */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 h-[520px] w-[520px] translate-x-1/4 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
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
              className={`text-balance text-display font-semibold text-foreground ${enter("animation-delay-100")}`}
            >
              Hi, I'm <span className="text-gradient">Zaynab Shaltout</span>
            </h1>

            {/* Title */}
            <p className={`mt-4 text-lead font-medium text-foreground/80 ${enter("animation-delay-200")}`}>
              Full-Stack Developer | React &amp; Next.js
            </p>

            {/* Description */}
            <p className={`mt-6 max-w-xl text-lead text-muted-foreground ${enter("animation-delay-300")}`}>
              I build complete web applications, from responsive React and Next.js interfaces
              to API routes, authentication, and cloud backend services. I care about clean code
              and products that are simple and pleasant to use.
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

          {/* Photo: above the text on mobile, right column on desktop */}
          <div className={`order-first justify-self-start lg:order-last lg:justify-self-end ${enter()}`}>
            <div className="rounded-full bg-gradient-to-br from-primary via-highlight to-primary/40 p-[2px] shadow-card">
              <img
                src={profilePhoto}
                alt="Zaynab Shaltout"
                width={320}
                height={320}
                decoding="async"
                className="h-28 w-28 rounded-full border-4 border-background object-cover sm:h-32 sm:w-32 lg:h-72 lg:w-72 xl:h-80 xl:w-80"
                style={{ objectPosition: "center 1%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
