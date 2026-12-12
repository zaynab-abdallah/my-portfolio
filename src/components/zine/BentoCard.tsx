import { useEffect, useState, type CSSProperties, type ElementType, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export interface BentoCardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Delay before the card rises into place, in ms. */
  delay?: number;
  href?: string;
  target?: string;
  rel?: string;
}

/**
 * Glass card used across the sections: rises in when scrolled into view and carries a
 * spotlight that follows the mouse (styles: .zn-card in styles/zine.css).
 *
 * The card gets "is-in" once it has been seen, so its contents can animate from there.
 * Keyboard safety: focus moving inside reveals it at once. Reduced motion: visible from the start.
 */
const BentoCard = ({ as: Tag = "div", delay = 0, className, style, children, onPointerMove, ...rest }: BentoCardProps) => {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLElement>();
  const [focused, setFocused] = useState(false);
  const [settled, setSettled] = useState(false);
  const shown = reduced || inView || focused;

  // Once it has arrived, drop the entrance styles so hover and filter transitions are not delayed
  useEffect(() => {
    if (!shown) return;
    const timer = window.setTimeout(() => setSettled(true), delay + 900);
    return () => window.clearTimeout(timer);
  }, [shown, delay]);

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--zn-mx", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--zn-my", `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <Tag
      {...rest}
      ref={ref}
      className={cn("zn-card zn-lift", !reduced && !settled && !focused && "zn-rv", shown && "is-in", className)}
      style={{ "--zn-d": `${delay}ms`, ...style } as CSSProperties}
      onPointerMove={move}
      onFocusCapture={() => setFocused(true)}
    >
      {children}
    </Tag>
  );
};

export default BentoCard;
