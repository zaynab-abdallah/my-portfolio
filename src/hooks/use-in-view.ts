import { useEffect, useRef, useState, type RefObject } from "react";

export interface UseInViewOptions {
  /** Portion of the element that must be visible (0–1). Default 0: any visible pixel. */
  threshold?: number;
  /** Margin around the viewport, CSS syntax. Default "0px". */
  rootMargin?: string;
  /** Stop observing after the first time the element enters the viewport. Default true. */
  once?: boolean;
}

/**
 * Tracks whether an element is inside the viewport.
 *
 * The defaults (threshold 0, no negative margin) guarantee that every element,
 * however tall or however close to the end of the page, can be reported as
 * visible. If IntersectionObserver is unavailable, the element is reported as
 * visible immediately so content is never left hidden.
 */
export function useInView<T extends Element = HTMLElement>({
  threshold = 0,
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
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}
