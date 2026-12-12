import { useEffect, useRef, useState, type RefObject } from "react";

export interface UseInViewOptions {
  /**
   * How far up the viewport the element's top must come before it counts as "in view",
   * as a fraction of the viewport height from the top. Default 0.85 (the top has passed
   * the lowest 15% of the screen), so entrance animations play where they can be seen.
   */
  enterAt?: number;
  /** Margin around the viewport, CSS syntax. Default "0px". */
  rootMargin?: string;
  /** Stop observing after the first time the element enters the viewport. Default true. */
  once?: boolean;
}

// Fine-grained thresholds so the callback keeps firing while the element moves up the screen.
const THRESHOLDS = Array.from({ length: 51 }, (_, i) => i / 50);

/**
 * Tracks whether an element is in view.
 *
 * An element counts as in view when it is intersecting the viewport AND either its top has
 * risen above `enterAt` of the viewport height, or it is (almost) fully visible. The second
 * rule guarantees that short elements at the very end of the page, which can never scroll
 * that high, are still reported. Tall elements always qualify once their top passes the line.
 * If IntersectionObserver is unavailable, the element is reported as visible immediately,
 * so content is never left hidden.
 */
export function useInView<T extends Element = HTMLElement>({
  enterAt = 0.85,
  rootMargin = "0px",
  once = true,
}: UseInViewOptions = {}): [RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
        // Vertical visibility only: elements that start shifted sideways (slide-in from the
        // left/right) are partly clipped horizontally, so their overall intersectionRatio
        // never reaches 1 even when fully on screen.
        const box = entry.boundingClientRect;
        const verticallyVisible = box.height > 0 ? entry.intersectionRect.height / box.height : 0;
        const entered = entry.isIntersecting && (box.top <= viewportHeight * enterAt || verticallyVisible >= 0.98);
        if (entered) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once && !entry.isIntersecting) {
          setInView(false);
        }
      },
      { threshold: THRESHOLDS, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enterAt, rootMargin, once]);

  return [ref, inView];
}
