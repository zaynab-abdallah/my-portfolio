import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Id of the h2, referenced by the section's aria-labelledby. */
  id: string;
  kicker: string;
  title: string;
  /** Closing words of the title, drawn in the gradient. */
  accent: string;
  /** Short line under the title. */
  meta?: ReactNode;
  /** Sits beside the title on wide screens (lead text or filters). */
  aside?: ReactNode;
}

const SectionHeading = ({ id, kicker, title, accent, meta, aside }: SectionHeadingProps) => (
  <header className="zn-head">
    <div>
      <span className="zn-kicker">{kicker}</span>
      <h2 id={id} className="zn-title">
        {title} <span className="zn-grad-text">{accent}</span>
      </h2>
      {meta}
    </div>
    {aside}
  </header>
);

export default SectionHeading;
