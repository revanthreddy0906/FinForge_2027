import { trainingCase } from "@/config/training-case";
import { CaseOpener } from "../case/case-opener";
import { FraudMeter } from "../case/fraud-meter";
import { NodeDot } from "../brand/node-dot";
import { CameraScene } from "../world/scenes";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";

/** Straight after the hero: what fraud costs while you read, then a case to try yourself. */
export function CaseSection() {
  return (
    <Section id="case" labelledBy="case-title" scene={<CameraScene />}>
      <FraudMeter />
      <SectionHeader
        id="case-title"
        index="00"
        eyebrow="Case file"
        title="Some of these payments are fraud. Which ones?"
        description="You have a customer's statement and 60 seconds. Flag the scams, but leave the genuine payments alone: blocking an honest customer costs you too."
      />
      <CaseOpener>
        <div className="flex flex-col gap-md">
          <h3 className="font-display text-heading-3 text-text-display">{trainingCase.title}</h3>
          <p className="text-label text-text-primary">{trainingCase.customer}</p>
          <ul className="flex flex-col gap-xs text-body text-text-secondary">
            {trainingCase.facts.map((fact) => (
              <li key={fact} className="flex items-baseline gap-sm">
                <NodeDot kind="solid" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </CaseOpener>
    </Section>
  );
}
