import { useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export interface RevealProps {
  children: ReactNode;
  /** Element to render, e.g. "section" or "li". Default "div". */
  as?: ElementType;
  className?: string;
  /** Delay before the reveal starts, in ms. Use index * 60 to stagger lists. */
  delay?: number;
  /** Transition duration in ms. Default 600. */
  duration?: number;
  /** Starting vertical offset in px. Default 16. */
  y?: number;
  /** Reveal only the first time the element enters the viewport. Default true. */
  once?: boolean;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Fades and lifts its children into place when they scroll into view.
 *
 * Accessibility:
 * - Content always stays in the DOM and in the accessibility tree
 *   (no display:none, visibility:hidden or aria-hidden).
 * - Users who prefer reduced motion get the content fully visible with no
 *   transition, decided on the first render.
 * - If keyboard focus moves inside before the element is scrolled into view,
 *   it is revealed immediately so focused controls are never invisible.
 * - Only opacity and transform change, so surrounding layout never shifts.
 */
export function Reveal({
  children,
  as: Component = "div",
  className,
  delay = 0,
  duration = 600,
  y = 16,
  once = true,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLElement>({ once });
  // Keyboard safety net: if focus moves inside before the element has scrolled
  // into view, reveal it so a focused control is never invisible.
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const visible = inView || hasFocusWithin;

  if (prefersReducedMotion) {
    return (
      <Component ref={ref} className={className}>
        {children}
      </Component>
    );
  }

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : `translate3d(0, ${y}px, 0)`,
    transition: `opacity ${duration}ms ${EASE} ${delay}ms, transform ${duration}ms ${EASE} ${delay}ms`,
  };

  return (
    <Component
      ref={ref}
      className={className}
      style={style}
      onFocusCapture={hasFocusWithin ? undefined : () => setHasFocusWithin(true)}
    >
      {children}
    </Component>
  );
}

export default Reveal;
