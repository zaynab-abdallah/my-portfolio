import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type Theme = "dark" | "light";

/**
 * Write the theme straight onto <html> (class + color-scheme). next-themes does the same,
 * but doing it here as well guarantees the page colours always follow the button,
 * even if a stale class (e.g. from an older build) is left on the element.
 */
function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

/**
 * Switches between the dark (default) and light themes.
 * next-themes stores the choice in localStorage ("theme"); the icon and label are derived
 * from the same value that is applied to the page, so they can never disagree.
 * The label names the action, so screen readers announce what pressing it will do.
 *
 * Where the View Transitions API exists (and motion is allowed), the new theme spreads out
 * in a circle from the button; elsewhere it switches instantly.
 */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  // Dark is the default, so anything other than an explicit "light" counts as dark.
  const current: Theme = resolvedTheme === "light" ? "light" : "dark";
  const next: Theme = current === "dark" ? "light" : "dark";
  const label = `Switch to ${next} theme`;

  // Keep <html> in sync with the resolved theme (also corrects a mismatched class on load).
  useEffect(() => {
    if (resolvedTheme === "light" || resolvedTheme === "dark") applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  const toggle = () => {
    const swap = () => {
      applyTheme(next);
      setTheme(next);
    };
    const doc = document as ViewTransitionDocument;
    const button = buttonRef.current;
    if (!doc.startViewTransition || prefersReducedMotion || !button) {
      swap();
      return;
    }

    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = doc.startViewTransition(() => flushSync(swap));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        /* transition skipped: the theme has still been applied */
      });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-pill text-muted-foreground transition-colors duration-base ease-out-soft hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:h-10 md:w-10"
    >
      {/* Both icons are present; the inactive one rotates away */}
      <Sun
        aria-hidden="true"
        className={`absolute h-5 w-5 transition-[transform,opacity] duration-slow ease-out-soft motion-reduce:transition-none ${
          current === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
        }`}
      />
      <Moon
        aria-hidden="true"
        className={`absolute h-5 w-5 transition-[transform,opacity] duration-slow ease-out-soft motion-reduce:transition-none ${
          current === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0"
        }`}
      />
    </button>
  );
};

export default ThemeToggle;
