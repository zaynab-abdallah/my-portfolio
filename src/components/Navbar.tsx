import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const MOBILE_MENU_ID = "mobile-menu";

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  // "instant" (not "auto") because html has a global scroll-behavior: smooth.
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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: scrollBehavior });
    setIsMobileMenuOpen(false);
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
      <nav aria-label="Primary" className="max-w-6xl mx-auto px-6 h-16 lg:h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className={`text-xl font-bold text-foreground hover:text-primary transition-colors ${focusRing}`}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: scrollBehavior });
          }}
        >
          <img className="h-10 md:h-12 w-auto object-contain" src={`${import.meta.env.BASE_URL}logo.png`} alt="Zaynab Shaltout Logo" />
        </a>

        <div className="flex items-center gap-1 md:gap-4">
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className={`text-sm text-muted-foreground hover:text-foreground transition-colors duration-base ease-out-soft relative group ${focusRing}`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-[width] duration-base ease-out-soft motion-reduce:transition-none group-hover:w-full" />
              </button>
            ))}
            <Button variant="brand" size="sm" onClick={() => scrollToSection("#contact")}>
              Hire Me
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
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div id={MOBILE_MENU_ID} className="md:hidden bg-background border-t border-border">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className={`block w-full text-left text-muted-foreground hover:text-foreground transition-colors duration-base ease-out-soft py-2.5 ${focusRing}`}
              >
                {link.label}
              </button>
            ))}
            <Button variant="brand" size="sm" className="w-full" onClick={() => scrollToSection("#contact")}>
              Hire Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
