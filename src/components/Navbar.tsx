import { useState, useEffect, useRef, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const MOBILE_MENU_ID = "mobile-menu";

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * Scrolls to a section and moves keyboard focus to its heading, so the next Tab
 * continues inside that section and screen readers announce where the user landed.
 * The heading is made focusable (tabindex -1) only when needed, without an outline.
 */
const goToSection = (id: string, behavior: ScrollBehavior) => {
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior });
  const target = document.getElementById(section.getAttribute("aria-labelledby") ?? "") ?? section;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.style.outline = "none";
  target.focus({ preventScroll: true });
};

/**
 * True only for an ordinary left click. Ctrl/Cmd-click (new tab), Shift-click (new window),
 * Alt-click, middle/right clicks and already-handled events keep the browser's native behavior.
 */
const isPlainLeftClick = (e: MouseEvent<HTMLAnchorElement>) =>
  e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  // "instant" (not "auto") so scrolling is never smooth under reduced motion.
  const scrollBehavior: ScrollBehavior = prefersReducedMotion ? "instant" : "smooth";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll(); // correct state when the page loads already scrolled
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape closes the mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  // Real links (href="#section"), so they are announced as links and can be opened in a new tab;
  // a normal click scrolls and moves focus into the section instead of jumping.
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    goToSection(href.slice(1), scrollBehavior);
  };

  // Solid while the mobile menu is open (nothing shows through), glass once scrolled.
  const headerSurface = isMobileMenuOpen
    ? "bg-background border-border"
    : isScrolled
      ? "bg-background/80 backdrop-blur-lg border-border"
      : "bg-transparent border-transparent";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-base ease-out-soft ${headerSurface}`}
    >
      {/* Skip link: first Tab stop, visible only while focused */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to main content
      </a>

      {/* One navigation landmark for the bar and the mobile menu */}
      <nav aria-label="Primary">
        <div className="max-w-6xl mx-auto px-6 h-16 lg:h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#main"
            className={`text-xl font-bold text-foreground hover:text-primary transition-colors ${focusRing}`}
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: scrollBehavior });
              document.getElementById("main")?.focus({ preventScroll: true });
            }}
          >
            <img className="h-10 md:h-12 w-auto object-contain" src={`${import.meta.env.BASE_URL}logo.png`} alt="Zaynab Shaltout, back to top" />
          </a>

          <div className="flex items-center gap-1 md:gap-4">
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm text-muted-foreground hover:text-foreground transition-colors duration-base ease-out-soft relative group ${focusRing}`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-[width] duration-base ease-out-soft motion-reduce:transition-none group-hover:w-full" />
                </a>
              ))}
              <Button variant="brand" size="sm" asChild>
                <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
                  Hire Me
                </a>
              </Button>
            </div>

            {/* Theme toggle: always visible (after "Hire Me" on desktop, before the menu button on mobile) */}
            <ThemeToggle />

            {/* Mobile menu button (44px touch target; -mr keeps the icon aligned with the page edge) */}
            <button
              ref={menuButtonRef}
              type="button"
              className={`md:hidden -mr-2.5 inline-flex h-11 w-11 items-center justify-center text-foreground ${focusRing}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu: always in the DOM (so aria-controls resolves), hidden while closed */}
        <div id={MOBILE_MENU_ID} hidden={!isMobileMenuOpen} className="md:hidden bg-background border-t border-border">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block w-full text-left text-muted-foreground hover:text-foreground transition-colors duration-base ease-out-soft py-2.5 ${focusRing}`}
              >
                {link.label}
              </a>
            ))}
            <Button variant="brand" size="sm" className="w-full" asChild>
              <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
                Hire Me
              </a>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
