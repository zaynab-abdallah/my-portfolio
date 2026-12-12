import { useCallback, type MouseEvent } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Scrolls to a section and moves keyboard focus to its heading, so the next Tab
 * continues inside that section and screen readers announce where the user landed.
 * The heading is made focusable (tabindex -1) only when needed, without an outline.
 */
export const goToSection = (id: string, behavior: ScrollBehavior) => {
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
export const isPlainLeftClick = (e: MouseEvent) =>
  e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;

/** Click handler for real in-page links (href="#section"). */
export function useSectionLink() {
  // "instant" (not "auto") because html has a global scroll-behavior: smooth.
  const behavior: ScrollBehavior = usePrefersReducedMotion() ? "instant" : "smooth";
  return useCallback(
    (e: MouseEvent, id: string) => {
      if (!isPlainLeftClick(e)) return;
      e.preventDefault();
      goToSection(id, behavior);
    },
    [behavior],
  );
}
