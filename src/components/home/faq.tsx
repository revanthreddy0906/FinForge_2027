import { event, prizePerStatement, teamSizeLabel } from "@/config/event";
import { formatINR } from "@/lib/format-inr";
import { FaqItem } from "../ui/faq-item";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";

const whereAndWhen =
  event.venue === null
    ? `In ${event.city} on ${event.dateLabel} (Saturday and Sunday). The venue will be announced separately.`
    : `${event.venue.name}, ${event.venue.address}, on ${event.dateLabel} (Saturday and Sunday).`;

const faqs = [
  {
    q: "Who is eligible to take part?",
    a: `The event is open to engineering college students and graduates only. Participants must be studying at an engineering college, or have graduated from one in ${String(event.eligibility.earliestGraduationYear)} or later. Students of degree and other colleges are not eligible.`,
  },
  {
    q: "How do teams register?",
    a: `The team leader registers the full team of ${teamSizeLabel} using a single form. ${String(event.teamCount)} teams will compete.`,
  },
  {
    q: "What is the team size?",
    a: `Each team must have exactly ${String(event.team.size)} members, including the team leader.`,
  },
  {
    q: "Where and when is the event?",
    a: `${whereAndWhen} It is a two-day festival with a ${String(event.hackathonHours)}-hour hackathon at its centre.`,
  },
  {
    q: "When are the problem statements released?",
    a: "On the day of the event. Each team's timer starts when it receives its problem statement. We recommend preparing in four areas: how fraud works, how it is detected, what makes a strong solution, and the financial and regulatory context.",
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
    a: "Registration dates will be announced soon, on this page and on Instagram at @${event.instagram.handle}.",
  },
] as const;

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-2xl lg:grid-cols-[1fr_1.4fr] lg:gap-3xl">
        <SectionHeader id="faq-title" index="05" eyebrow="FAQ" title="Frequently asked questions" />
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
