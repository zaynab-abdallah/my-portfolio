import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { socialLinks } from "@/data/social";
import { useSectionLink } from "@/lib/go-to-section";
import HeroStack from "@/components/HeroStack";

const delay = (ms: number) => ({ "--zn-d": `${ms}ms` }) as CSSProperties;

const Hero = () => {
  const goTo = useSectionLink();

  return (
    <section data-zn aria-labelledby="hero-title" className="zn-hero">
      <span aria-hidden="true" className="zn-aurora zn-aurora-a" />
      <span aria-hidden="true" className="zn-aurora zn-aurora-2 zn-aurora-b" />

      <div className="zn-wrap zn-hero-grid">
        {/* Text column (first in reading order) */}
        <div>
          <p className="zn-enter">
            <span className="zn-status">
              <span aria-hidden="true" className="zn-dot" />
              Available for new opportunities
            </span>
          </p>

          {/* Not animated on purpose: gradient-clipped text can fail to paint inside an animated element */}
          <h1 id="hero-title">
            <span className="zn-hi">Hi, I'm </span>
            <span className="zn-grad-text">Zaynab Shaltout</span>
          </h1>

          <p className="zn-role zn-enter" style={delay(120)}>
            Full-Stack Developer | React, Next.js, Python &amp; FastAPI
          </p>

          {/* Technologies limited to those used in published projects */}
          <p className="zn-hero-lead zn-enter" style={delay(200)}>
            I build complete web applications, from responsive React and Next.js interfaces to REST APIs with Python,
            FastAPI, and PostgreSQL, including authentication and automated tests. I care about clean code and products
            that are simple and pleasant to use.
          </p>

          <div className="zn-cta zn-enter" style={delay(280)}>
            <a className="zn-btn zn-btn-main" href="#projects" onClick={(e) => goTo(e, "projects")}>
              View Projects
              <ArrowDown aria-hidden="true" />
            </a>
            <a className="zn-btn" href="#contact" onClick={(e) => goTo(e, "contact")}>
              Contact Me
            </a>
          </div>

          <ul aria-label="Social links" className="zn-social zn-enter" style={delay(360)}>
            {socialLinks.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={isExternal ? `${link.label} (opens in a new tab)` : link.label}
                  >
                    <link.icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* The full stack, in 3D (after the text on mobile) */}
        <HeroStack />
      </div>
    </section>
  );
};

export default Hero;
