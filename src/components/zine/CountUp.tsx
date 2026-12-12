import { useEffect, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Counts from zero when first seen. Screen readers always get the final number. */
const CountUp = ({ to, className }: { to: number; className?: string }) => {
  const reduced = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    const start = performance.now();
    const step = (time: number) => {
      const p = Math.min(1, Math.max(0, (time - start) / 1200));
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{reduced ? to : value}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
};

export default CountUp;
