import { useState, useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { goToSection, isPlainLeftClick } from "@/lib/go-to-section";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const MOBILE_MENU_ID = "mobile-menu";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;

type SectionId = (typeof navLinks)[number]["id"];

/**
 * Floating pill navigation.
 * - The link of the section in view is marked (aria-current) and a highlight slides to it.
 * - A thin line along the bottom of the pill shows reading progress.
 * - Below 921px the links move into a menu (Escape or a tap outside closes it).
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});
  // The link last clicked; used at the very end of the page, where two sections share the screen
  const pickedRef = useRef<SectionId | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  // "instant" (not "auto") so scrolling is never smooth under reduced motion.
  const scrollBehavior: ScrollBehavior = prefersReducedMotion ? "instant" : "smooth";

  // Scrolled state, reading progress and the section in view (one read per frame)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      // The last section whose top has passed a line 40% down the viewport
      let current: SectionId | null = null;
      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      });
      if (max > 0 && window.scrollY >= max - 2) current = pickedRef.current === "experience" ? "experience" : "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const forget = () => {
      pickedRef.current = null;
    };
    update(); // correct state when the page loads already scrolled
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", forget, { passive: true });
    window.addEventListener("touchstart", forget, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", forget);
      window.removeEventListener("touchstart", forget);
    };
  }, []);

  // Slide the highlight to the active link
  useLayoutEffect(() => {
    const measure = () => {
      const link = active ? linkRefs.current[active] : null;
      const item = link?.parentElement;
      setIndicator(link && item ? { left: item.offsetLeft, width: item.offsetWidth } : null);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // Escape, a tap outside or a wider window closes the mobile menu.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setIsMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 920) setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isMobileMenuOpen]);

  // Real links (href="#section"), so they are announced as links and can be opened in a new tab;
  // a normal click scrolls and moves focus into the section instead of jumping.
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    pickedRef.current = id;
    goToSection(id, scrollBehavior);
  };

  const linkProps = (id: SectionId) => ({
    href: `#${id}`,
    "aria-current": active === id ? ("location" as const) : undefined,
    onClick: (e: MouseEvent<HTMLAnchorElement>) => handleNavClick(e, id),
  });

  const hireProps = {
    href: "#contact",
    className: "zn-hire",
    onClick: (e: MouseEvent<HTMLAnchorElement>) => handleNavClick(e, "contact"),
  };

  return (
    <header
      ref={headerRef}
      data-zn
      className={`zn-nav ${isScrolled ? "is-scrolled" : ""} ${isMobileMenuOpen ? "is-open" : ""}`}
    >
      {/* Skip link: first Tab stop, visible only while focused */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      {/* One navigation landmark for the bar and the mobile menu */}
      <nav aria-label="Primary" className="zn-nav-in">
        <div className="zn-nav-pill">
          <a
            href="#main"
            className="zn-brand"
            aria-label="Zaynab Shaltout, back to top"
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: scrollBehavior });
              document.getElementById("main")?.focus({ preventScroll: true });
            }}
          >
            <i aria-hidden="true" className="zn-mono">ZS</i>
            <b aria-hidden="true">Zaynab</b>
          </a>

          {/* Desktop links with the sliding highlight */}
          <ul className="zn-nav-links">
            <li
              aria-hidden="true"
              className="zn-nav-ind"
              style={{
                width: indicator?.width ?? 0,
                transform: `translateX(${indicator?.left ?? 0}px)`,
                opacity: indicator ? 1 : 0,
              }}
            />
            {navLinks.map((link) => (
              <li key={link.id}>
                <a ref={(el) => (linkRefs.current[link.id] = el)} {...linkProps(link.id)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="zn-nav-actions">
            <ThemeToggle />
            <a {...hireProps}>Hire me</a>
            <button
              ref={menuButtonRef}
              type="button"
              className="zn-icon-btn zn-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          <span aria-hidden="true" className="zn-nav-progress">
            <span ref={progressRef} />
          </span>
        </div>

        {/* Mobile menu: always in the DOM (so aria-controls resolves), hidden while closed */}
        <div id={MOBILE_MENU_ID} hidden={!isMobileMenuOpen} className="zn-nav-menu">
          {navLinks.map((link) => (
            <a key={link.id} {...linkProps(link.id)}>
              {link.label}
            </a>
          ))}
          <a {...hireProps}>Hire me</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
