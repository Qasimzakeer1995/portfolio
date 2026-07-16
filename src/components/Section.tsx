import type { ReactNode } from "react";
import Reveal from "./Reveal";

/**
 * Standard section shell: consistent vertical rhythm, an anchor id for the
 * navbar, and an optional eyebrow + heading that reveal on scroll.
 */
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="container-px">
        {(eyebrow || title) && (
          <Reveal className="mb-12 max-w-2xl">
            {eyebrow && (
              <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            )}
            {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
