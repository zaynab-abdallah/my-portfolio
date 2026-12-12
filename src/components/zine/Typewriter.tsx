import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Types and erases each word in turn. Decorative: give screen readers the list separately. */
const Typewriter = ({ words, className }: { words: string[]; className?: string }) => {
  const reduced = usePrefersReducedMotion();
  const [{ word, length, erasing }, setState] = useState({ word: 0, length: words[0].length, erasing: false });

  useEffect(() => {
    if (reduced) return;
    const full = words[word].length;
    const wait = erasing ? 35 : length === full ? 2200 : 70;
    const timer = window.setTimeout(() => {
      setState((s) => {
        if (!s.erasing) return s.length === words[s.word].length ? { ...s, erasing: true } : { ...s, length: s.length + 1 };
        return s.length > 0 ? { ...s, length: s.length - 1 } : { word: (s.word + 1) % words.length, length: 1, erasing: false };
      });
    }, wait);
    return () => window.clearTimeout(timer);
  }, [reduced, word, length, erasing, words]);

  return (
    <span aria-hidden="true">
      <span className={className}>{reduced ? words[0] : words[word].slice(0, length)}</span>
      {!reduced && <span className="zn-caret" />}
    </span>
  );
};

export default Typewriter;
