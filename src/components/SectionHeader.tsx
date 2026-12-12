import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";

export interface SectionHeaderProps {
  /** Small uppercase label above the title, e.g. "Projects". */
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Default "center". Use "left" for sections with a two-column layout. */
  align?: "center" | "left";
  /** Heading level for the title. Default "h2". */
  as?: "h1" | "h2" | "h3";
  /** Placed on the heading element, so the section can use aria-labelledby={id}. */
  id?: string;
  className?: string;
  /** Controlled reveal (see Reveal's `show`); omit to reveal on its own when scrolled into view. */
  show?: boolean;
}

/**
 * Shared section header: eyebrow label, title and optional description.
 * Uses the T2.2 type tokens (text-eyebrow, text-h2, text-lead).
 * Fades in when scrolled into view (instantly visible under reduced motion).
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  id,
  className,
  show,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <Reveal
      as="header"
      show={show}
      className={cn("mb-12 md:mb-16", centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}
    >
      <p className="mb-4 font-mono text-eyebrow uppercase text-primary">{eyebrow}</p>
      <Heading id={id} className="text-balance font-display text-h2 font-semibold text-foreground">
        {title}
      </Heading>
      {/* Decorative gradient underline (static; fades in with the header) */}
      <span
        aria-hidden="true"
        className={`mt-5 block h-1 w-12 rounded-pill bg-gradient-to-r from-primary to-highlight${centered ? " mx-auto" : ""}`}
      />
      {description && (
        // Plain string on purpose: cn/tailwind-merge would treat text-lead (custom font size)
        // and text-muted-foreground as conflicting and drop text-lead.
        <p className={`mt-4 text-lead text-muted-foreground${centered ? " mx-auto max-w-2xl" : ""}`}>{description}</p>
      )}
    </Reveal>
  );
}

export default SectionHeader;
