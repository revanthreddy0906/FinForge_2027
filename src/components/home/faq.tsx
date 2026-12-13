import { event, teamSizeLabel } from "@/config/event";
import { formatINR } from "@/lib/format-inr";
import { FaqItem } from "../ui/faq-item";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";

const faqs = [
  {
    q: "Who can take part?",
    a: `College students, in teams of ${teamSizeLabel}. One person registers the whole team. Only ${String(event.teamCount)} teams compete.`,
  },
  {
    q: "How big can a team be?",
    a: `At least ${String(event.team.minSize)} and at most ${String(event.team.maxSize)} members, including the team leader.`,
  },
  {
    q: "Where and when is it?",
    a: `${event.venue.name} (JHCC), ${event.venue.address}, on ${event.dateLabel} (Saturday and Sunday). It's a two-day festival with a ${String(event.hackathonHours)}-hour hackathon at its centre.`,
  },
  {
    q: "When do we get the problem statements?",
    a: "Minutes before the timer starts. Come prepared on how fraud works, how it's detected, what makes a strong solution, and the financial and regulatory context.",
  },
  {
    q: "How are projects judged?",
    a: `On ${event.judgingCriteria.join(", ").toLowerCase().replace(" ai", " AI")}, with a focus on practical relevance and real-world potential. Teams are split into ${String(event.judgingPanels.count)} groups, each judged by its own panel of experts.`,
  },
  {
    q: "How is the prize pool split?",
    a: `The ${formatINR(event.prizePool)} pool is shared equally across the ${String(event.judgingPanels.count)} judging panels: ${formatINR(event.judgingPanels.prizeRupees)} per panel.`,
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
