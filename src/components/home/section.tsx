import type { ReactNode } from "react";
import { Reveal } from "../motion/reveal";

interface SectionProps {
  id: string;
  labelledBy: string;
  tone?: "canvas" | "surface";
  /** Decoration behind the content (see components/world/scenes.tsx). */
  scene?: ReactNode;
  children: ReactNode;
}

/** Page section shell: alternating veil over the page's world backdrop, section spacing, content width, scroll reveal. */
export function Section({ id, labelledBy, tone = "canvas", scene, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate scroll-mt-16 px-gutter py-section md:scroll-mt-20 ${tone === "surface" ? "section-veil" : ""}`}
    >
      {scene}
      <Reveal className="mx-auto flex max-w-content flex-col gap-2xl md:gap-3xl">{children}</Reveal>
    </section>
  );
}
