import { Heart } from "lucide-react";
import { socialLinks } from "@/data/social";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">
        {/* Copyright */}
        <div className="text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Zaynab Shaltout. All rights reserved.
          </p>
          {/* Heart stays inline in the text so the spaces around it are real ("Built with love using…") */}
          <p className="mt-1 text-xs text-muted-foreground">
            Built with{" "}
            <Heart className="inline-block h-3 w-3 align-[-0.125em] text-primary" aria-hidden="true" />
            <span className="sr-only">love</span> using React &amp; Tailwind
          </p>
        </div>

        {/* Social links */}
        <ul aria-label="Social links" className="flex items-center gap-2">
          {socialLinks.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={isExternal ? `${link.label} (opens in a new tab)` : link.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-control text-muted-foreground transition-colors duration-base ease-out-soft hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <link.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
