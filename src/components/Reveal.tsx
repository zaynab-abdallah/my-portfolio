import { useState, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Other attributes (id, aria-labelledby, …) are passed through to the rendered element. */
export interface RevealProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "style"> {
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
  /** Starting horizontal offset in px (negative = from the left). Default 0. */
  x?: number;
  /**
   * Controlled mode: when given, this decides visibility instead of the element's own
   * viewport check. Lets a parent reveal a group in a fixed order (use `delay` to stagger).
   */
  show?: boolean;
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
  x = 0,
  show,
  ...rest
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLElement>({ once });
  // Keyboard safety net: if focus moves inside before the element has scrolled
  // into view, reveal it at once (no fade) so a focused control is never invisible.
  const [revealedByFocus, setRevealedByFocus] = useState(false);
  const visible = (show ?? inView) || revealedByFocus;

  if (prefersReducedMotion) {
    return (
      <Component ref={ref} className={className} {...rest}>
        {children}
      </Component>
    );
  }

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : `translate3d(${x}px, ${y}px, 0)`,
    transition: revealedByFocus
      ? "none"
      : `opacity ${duration}ms ${EASE} ${delay}ms, transform ${duration}ms ${EASE} ${delay}ms`,
  };

  return (
    <Component
      {...rest}
      ref={ref}
      className={className}
      style={style}
      onFocusCapture={visible ? undefined : () => setRevealedByFocus(true)}
    >
      {children}
    </Component>
  );
}

export default Reveal;
