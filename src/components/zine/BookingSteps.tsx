import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** The booking flow; steps light up one after another while the list is on screen. */
const BookingSteps = ({ steps }: { steps: string[] }) => {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced || typeof IntersectionObserver === "undefined") return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(() => setStep((s) => (s % steps.length) + 1), 1100);
    });
    observer.observe(node);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [reduced, steps.length]);

  return (
    <ol ref={ref} className="zn-steps" aria-label="Booking flow">
      {steps.map((text, i) => (
        <li key={text} className={reduced || i < step ? "is-on" : ""}>
          <span>{i + 1}</span>
          {text}
        </li>
      ))}
    </ol>
  );
};

export default BookingSteps;
