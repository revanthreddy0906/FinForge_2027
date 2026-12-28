import { event, prizePerStatement, teamSizeLabel } from "@/config/event";
import { formatINR } from "@/lib/format-inr";
import { FaqItem } from "../ui/faq-item";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";

const whereAndWhen =
  event.venue === null
    ? `In ${event.city} on ${event.dateLabel} (Saturday and Sunday). We'll announce the venue separately.`
    : `${event.venue.name}, ${event.venue.address}, on ${event.dateLabel} (Saturday and Sunday).`;

const faqs = [
  {
    q: "Who can take part?",
    a: `Engineering college students and graduates only: you must be studying at an engineering college now, or have graduated from one in ${String(event.eligibility.earliestGraduationYear)} or later. Students of degree and other colleges are not eligible.`,
  },
  {
    q: "How do teams register?",
    a: `One person registers the whole team of ${teamSizeLabel} in one go. Only ${String(event.teamCount)} teams compete.`,
  },
  {
    q: "How big can a team be?",
    a: `Exactly ${String(event.team.size)} members, including the team leader.`,
  },
  {
    q: "Where and when is it?",
    a: `${whereAndWhen} It's a two-day festival with a ${String(event.hackathonHours)}-hour hackathon at its centre.`,
  },
  {
    q: "When do we get the problem statements?",
    a: "On event day, and your timer starts when you get yours. Come prepared on how fraud works, how it's detected, what makes a strong solution, and the financial and regulatory context.",
  },
  {
    q: "How are projects judged?",
    a: `On ${event.judgingCriteria.join(", ").toLowerCase().replace(" ai", " AI")}, with a focus on practical relevance and real-world potential. Teams are split into ${String(event.judgingPanelCount)} groups, each judged by its own panel of experts.`,
  },
  {
    q: "How is the prize pool split?",
    a: `The ${formatINR(event.prizePool)} pool is shared equally across ${String(event.statementPrizes.statements)} problem statements, ${formatINR(prizePerStatement)} each: ${formatINR(event.statementPrizes.winnerRupees)} for the winner and ${formatINR(event.statementPrizes.runnerUpRupees)} for the runner-up.`,
  },
  {
    q: "When does registration open?",
    a: "Registration dates are announced soon. This page will show a Register button once it opens.",
  },
] as const;

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" tone="surface">
      <div className="grid gap-2xl lg:grid-cols-[1fr_1.4fr] lg:gap-3xl">
        <SectionHeader id="faq-title" index="06" eyebrow="FAQ" title="Questions, answered" />
        <div className="border-t border-border-default" data-reveal>
          {faqs.map((f, i) => (
            <FaqItem key={f.q} question={f.q} defaultOpen={i === 0}>
              {f.a}
            </FaqItem>
          ))}
        </div>
      </div>
    </Section>
  );
}
