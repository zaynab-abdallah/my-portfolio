import { useState, useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const MOBILE_MENU_ID = "mobile-menu";

const focusRing =
  "rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;

type SectionId = (typeof navLinks)[number]["id"];

/** Which layer of the stack each part of the page belongs to (the site's scroll "depth"). */
const LAYERS = {
  interface: { label: "Interface", dot: "bg-primary" },
  api: { label: "API", dot: "bg-highlight" },
  data: { label: "Data", dot: "bg-data" },
} as const;

const layerOf = (section: SectionId | null): keyof typeof LAYERS =>
  section === "skills" || section === "projects"
    ? "api"
    : section === "experience" || section === "contact"
      ? "data"
      : "interface";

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

/**
 * Floating pill navigation.
 * - The link of the section in view is marked (aria-current) and a highlight slides to it.
 * - A chip names the current layer of the stack (Interface / API / Data) in its colour.
 * - A thin violet -> cyan -> amber line along the bottom of the pill shows reading progress.
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});
  const prefersReducedMotion = usePrefersReducedMotion();
  // "instant" (not "auto") so scrolling is never smooth under reduced motion.
  const scrollBehavior: ScrollBehavior = prefersReducedMotion ? "instant" : "smooth";

  // Scrolled state + reading progress (written straight to the DOM: no re-render per frame)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update(); // correct state when the page loads already scrolled
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Section in view: the one crossing a line 40% down the viewport
  useEffect(() => {
    const sections = navLinks.map((link) => document.getElementById(link.id)).filter((s): s is HTMLElement => !!s);
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target.id) : visible.delete(entry.target.id)));
        const current = navLinks.find((link) => visible.has(link.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Slide the highlight to the active link
  useLayoutEffect(() => {
    const measure = () => {
      const link = active ? linkRefs.current[active] : null;
      setIndicator(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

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

  // Real links (href="#section"), so they are announced as links and can be opened in a new tab;
  // a normal click scrolls and moves focus into the section instead of jumping.
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    goToSection(id, scrollBehavior);
  };

  const layer = LAYERS[layerOf(active)];

  // Solid while the mobile menu is open, stronger glass once scrolled.
  const pillSurface = isMobileMenuOpen
    ? "bg-background border-border shadow-card"
    : isScrolled
      ? "bg-background/75 border-border shadow-card backdrop-blur-xl"
      : "bg-background/35 border-border/60 backdrop-blur-md";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 lg:pt-4">
      {/* Skip link: first Tab stop, visible only while focused */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to main content
      </a>

      {/* One navigation landmark for the bar and the mobile menu */}
      <nav aria-label="Primary" className="mx-auto max-w-5xl">
        <div
          className={`relative flex h-14 items-center justify-between overflow-hidden rounded-pill border pl-3 pr-1.5 transition-[background-color,border-color,box-shadow] duration-base ease-out-soft lg:h-16 lg:pl-4 lg:pr-2 ${pillSurface}`}
        >
          {/* Logo */}
          <a
            href="#main"
            className={`shrink-0 ${focusRing}`}
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: scrollBehavior });
              document.getElementById("main")?.focus({ preventScroll: true });
            }}
          >
            <img className="h-9 w-auto object-contain lg:h-10" src={`${import.meta.env.BASE_URL}logo.png`} alt="Zaynab Shaltout, back to top" />
          </a>

          {/* Desktop links with the sliding highlight */}
          <div className="relative hidden items-center md:flex">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 my-auto h-9 rounded-pill bg-accent transition-[transform,width,opacity] duration-slow ease-out-soft motion-reduce:transition-none"
              style={{
                width: indicator?.width ?? 0,
                transform: `translateX(${indicator?.left ?? 0}px)`,
                opacity: indicator ? 1 : 0,
              }}
            />
            {navLinks.map((link) => (
              <a
                key={link.id}
                ref={(el) => (linkRefs.current[link.id] = el)}
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-3.5 py-2 text-sm transition-colors duration-base ease-out-soft lg:px-4 ${focusRing} ${
                  active === link.id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1 lg:gap-2">
            {/* Current layer of the stack */}
            <span
              aria-hidden="true"
              className="hidden items-center gap-2 rounded-pill border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground lg:inline-flex"
            >
              <span className={`h-2 w-2 rounded-full transition-colors duration-slow ${layer.dot}`} />
              <span key={layer.label} className="animate-chip-in">
                {layer.label}
              </span>
            </span>

            <Button variant="brand" size="sm" className="hidden rounded-pill md:inline-flex" asChild>
              <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>
                Hire Me
              </a>
            </Button>

            {/* Theme toggle: always visible (after "Hire Me" on desktop, before the menu button on mobile) */}
            <ThemeToggle />

            {/* Mobile menu button (44px touch target) */}
            <button
              ref={menuButtonRef}
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center text-foreground md:hidden ${focusRing}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>

          {/* Reading progress, coloured through the three layers */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-pill">
            <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-[image:var(--gradient-stack)]" />
          </span>
        </div>

        {/* Mobile menu: always in the DOM (so aria-controls resolves), hidden while closed */}
        <div
          id={MOBILE_MENU_ID}
          hidden={!isMobileMenuOpen}
          className="mt-2 rounded-card border border-border bg-background p-3 shadow-card animate-chip-in md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`flex w-full items-center justify-between rounded-control px-3 py-3 text-left transition-colors duration-base ease-out-soft hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                active === link.id ? "bg-accent font-medium text-foreground" : "text-muted-foreground"
              }`}
            >
              {link.label}
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${LAYERS[layerOf(link.id)].dot}`} />
            </a>
          ))}
          <Button variant="brand" size="sm" className="mt-2 w-full" asChild>
            <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>
              Hire Me
            </a>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
