import { event, eventAtPlace } from "@/config/event";
import { formatINR } from "@/lib/format-inr";
import { NodeDot } from "../brand/node-dot";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";

/** "Why FinForge", from the official event document and brochure. */
const reasons = [
  {
    title: "Built at a new scale",
    body: "One of Telangana's first large-scale events to bring AI, FinTech and competitive innovation together.",
  },
  {
    title: "The state's best builders, in one room",
    body: `Aspiring engineers from ${String(event.collegeCount)} leading engineering colleges, working on real problems in finance.`,
  },
  {
    title: "Founders and policymakers, up close",
    body: "Interactive sessions with leading founders and policymakers, plus talks, mentorship and judging by leaders from finance and technology. Question them, learn from them and engage.",
  },
  {
    title: "A founder's story, first-hand",
    body: "A signature session with a young tech startup founder: ask anything, learn how they started, and see what's possible at your age.",
  },
  {
    title: "Mentorship that moves the needle",
    body: "Expert guidance while ideas become working products.",
  },
  {
    title: "Connections that last",
    body: "Ambitious young minds from across Telangana meet and build relationships that shape careers and companies.",
  },
] as const;

const eligibility = [
  {
    title: "Engineering students",
    body: "You are currently studying at an engineering college.",
  },
  {
    title: "Recent engineering graduates",
    body: `You graduated from an engineering college in ${String(event.eligibility.earliestGraduationYear)} or later.`,
  },
  {
    title: "Engineering colleges only",
    body: "Students and graduates of degree and other colleges are not eligible.",
  },
] as const;

export function About() {
  const stats = [
    [formatINR(event.prizePool), "Prize pool"],
    [String(event.teamCount), "Teams"],
    [`${String(event.hackathonHours)} hrs`, "Hackathon"],
    [String(event.team.size), "Members per team"],
  ] as const;

  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-2xl lg:grid-cols-[1.2fr_1fr] lg:gap-3xl">
        <SectionHeader
          id="about-title"
          index="01"
          eyebrow="About"
          title={event.headline}
          description={`${event.name}, the flagship event of ${event.organiser}, is a two-day innovation festival ${eventAtPlace}, built around a ${String(event.hackathonHours)}-hour AI FinTech hackathon. Student engineers from ${String(event.collegeCount)} of Telangana's leading engineering colleges come together to compete, build and connect.`}
        />
        <div className="flex flex-col justify-end gap-lg">
          <p className="text-body text-text-secondary" data-reveal>
            But this is much bigger than a hackathon. It&apos;s a place where talent, industry and
            opportunity meet. Don&apos;t compete to be in the top 5, or the top 10.{" "}
            <strong className="font-semibold text-text-primary">Compete to be the best.</strong>
          </p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border-subtle bg-border-subtle xl:grid-cols-4">
        {stats.map(([value, label]) => (
          <div
            key={label}
            className="flex min-w-0 flex-col gap-xs bg-bg-canvas p-md sm:p-lg md:p-xl"
            data-reveal
          >
            <dt className="order-2 text-body-sm text-text-muted">{label}</dt>
            {/* 7vw keeps "₹3,00,000" inside a half-width cell on 320px phones. */}
            <dd className="order-1 font-display text-heading-2 whitespace-nowrap text-text-display tabular-nums max-md:text-[min(var(--text-heading-2),7vw)]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-lg">
        <h3 className="font-display text-heading-3 text-text-display" data-reveal>
          Why FinForge
        </h3>
        <ul className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <li
              key={r.title}
              className="flex flex-col gap-xs border-t border-decor-circuit/40 pt-md"
              data-reveal
            >
              <p className="text-label text-text-primary">{r.title}</p>
              <p className="text-body text-text-secondary">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <div
        id="eligibility"
        className="flex scroll-mt-24 flex-col gap-lg rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl"
        data-reveal
      >
        <h3 className="font-display text-heading-3 text-text-display">Who can take part</h3>
        <ul className="grid gap-lg lg:grid-cols-3">
          {eligibility.map((rule) => (
            <li key={rule.title} className="flex flex-col gap-xs">
              <p className="flex items-center gap-sm text-label text-text-primary">
                <NodeDot />
                {rule.title}
              </p>
              <p className="text-body text-text-secondary">{rule.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-lg" data-reveal>
        <h3 className="font-display text-heading-3 text-text-display">
          The club behind it: {event.organiser}
        </h3>
        <div className="grid gap-md text-body text-text-secondary lg:grid-cols-2 lg:gap-3xl">
          <p>
            Founded in 2025, FinFoundry is a student-led financial literacy and innovation club at
            Chaitanya Bharathi Institute of Technology (CBIT), bringing together finance, technology
            and entrepreneurship.
          </p>
          <p>
            Through industry collaborations, expert engagements, research and hands-on initiatives,
            we work to turn curiosity into competence and ideas into impact. Our international
            finance lecture featured Magdalena Partac of Anglia Ruskin University, UK.
          </p>
        </div>
      </div>
    </Section>
  );
}
