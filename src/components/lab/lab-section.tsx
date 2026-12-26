import type { ReactNode } from "react";
import { Reveal } from "../motion/reveal";

interface LabSectionProps {
  id: string;
  labelledBy: string;
  /** Lays a light veil over the page's backdrop, to set neighbouring sections apart. */
  veil?: boolean;
  /** Decoration behind the content (see components/world/scenes.tsx). */
  scene?: ReactNode;
  children: ReactNode;
}

/** A Fraud Lab section: like the home page's, but it lets the world backdrop show through. */
export function LabSection({ id, labelledBy, veil = false, scene, children }: LabSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate scroll-mt-16 px-gutter py-section md:scroll-mt-20 ${veil ? "section-veil" : ""}`}
    >
      {scene}
      <Reveal className="mx-auto flex max-w-content flex-col gap-2xl md:gap-3xl">{children}</Reveal>
    </section>
  );
}
