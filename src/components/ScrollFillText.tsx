import { useEffect, useRef, type CSSProperties, type ElementType } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ScrollFillTextProps {
  text: string;
  /** Words (exact match, ignoring trailing punctuation) drawn in the accent colour once lit. */
  accents?: string[];
  as?: ElementType;
  className?: string;
}

const clean = (word: string) => word.replace(/[.,;:!?]+$/, "");

/**
 * Text whose words light up one by one as it scrolls through the viewport:
 * dim when its top enters the lower part of the screen, fully lit by the time it
 * reaches the upper middle. Progress is one CSS variable (--p) on the element, so a
 * scroll frame costs a single style write; each word derives its own opacity from it.
 *
 * Reading stays intact: it is one ordinary text element (words are plain spans, the
 * spaces are real text). Under reduced motion every word is lit from the start.
 */
export function ScrollFillText({ text, accents = [], as: Component = "p", className }: ScrollFillTextProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const words = text.split(" ");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion) {
      node.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top is at 85% of the viewport, 1 when the bottom reaches 55%
      const start = vh * 0.85;
      const end = vh * 0.55;
      const distance = start - (end - rect.height);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / distance));
      node.style.setProperty("--p", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <Component ref={ref} className={`scroll-fill ${className ?? ""}`} style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, index) => (
        <span key={index}>
          <span
            className="fill-word"
            data-accent={accents.includes(clean(word)) ? "true" : undefined}
            style={{ "--i": index } as CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Component>
  );
}

export default ScrollFillText;
