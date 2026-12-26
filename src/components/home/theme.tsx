import { event } from "@/config/event";
import { NodeDot } from "../brand/node-dot";
import { Card } from "../ui/card";
import { SectionHeader } from "../ui/section-header";
import { HookScene } from "../world/scenes";
import { ModelTuner } from "./model-tuner";
import { Section } from "./section";

/** "The problem in numbers", from the official event document and brochure. */
const numbers = [
  ["2,000%+", "rise in deepfake fraud attempts against financial services since 2022"],
  ["92%", "of financial institutions report fraudsters using generative AI"],
  ["₹22,931 Cr", "involved in digital payment frauds reported in India in 2025"],
] as const;

/** Reported digital payment fraud cases in India, in lakh (RBI discussion paper, 9 April 2026). */
const indiaCases = [
  { year: "2021", lakh: 2.6, label: "2.6 lakh", bar: "bg-decor-circuit" },
  { year: "2025", lakh: 28, label: "28 lakh", bar: "bg-bg-accent" },
] as const;
const mostCases = Math.max(...indiaCases.map((c) => c.lakh));

/** "Come prepared": the four areas teams should know before the problem statements are revealed. */
const areas = [
  {
    title: "How fraud works",
    body: "Deepfakes and voice cloning, synthetic identities, KYC bypass, account takeover, mule accounts, and attacks on AI systems themselves.",
  },
  {
    title: "How it is detected",
    body: "Rules versus machine learning, anomaly detection, supervised models, graph analytics for fraud rings, behavioral biometrics, and KYC/AML fundamentals.",
  },
  {
    title: "What separates strong solutions",
    body: "Handling class imbalance, metrics beyond accuracy (precision, recall, PR-AUC), weighing missed fraud against blocked customers, real-time constraints, explainability, fairness, privacy, and models that decay as fraudsters adapt.",
  },
  {
    title: "The financial and regulatory context",
    body: "How fraud hits profit and reputation, how breaches move markets, who bears liability, and how regulators are responding, including in India.",
  },
] as const;

export function Theme() {
  return (
    <Section id="theme" labelledBy="theme-title" tone="surface" scene={<HookScene />}>
      <SectionHeader
        id="theme-title"
        index="02"
        eyebrow="Theme"
        title={event.theme}
        description="Fighting AI-powered financial crime. With AI. Fraud no longer depends on stolen passwords and forged IDs. It runs on deepfakes, cloned voices, synthetic identities and automated attacks. FinForge 2027 challenges you to build the defences."
      />

      <div className="flex flex-col gap-md">
        <dl className="grid gap-px overflow-hidden rounded-md border border-border-subtle bg-border-subtle md:grid-cols-3">
          {numbers.map(([value, label]) => (
            <div key={value} className="flex flex-col gap-xs bg-bg-canvas p-lg md:p-xl" data-reveal>
              <dt className="order-2 text-body-sm text-text-secondary">{label}</dt>
              <dd className="order-1 font-display text-heading-2 text-text-accent tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-body-sm text-text-muted" data-reveal>
          Sources: Backbase (2026), Feedzai (2025), RBI discussion paper (April 2026).
        </p>
      </div>

      <div
        className="grid items-center gap-xl rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl lg:grid-cols-2 lg:gap-3xl lg:p-2xl"
        data-reveal
      >
        <div className="flex flex-col gap-md">
          <h3 className="font-display text-heading-3 text-text-display">
            Why it&apos;s urgent in India
          </h3>
          <p className="text-body text-text-secondary">
            Reported digital payment frauds grew more than tenfold in four years. Rule-based
            security that only knows past fraud patterns struggles against attacks on digital
            identities, human trust and real-time payments.
          </p>
          <p className="text-body-lg text-text-primary">
            We&apos;re in the era of defending smart AI by building smarter AI.
          </p>
        </div>
        <div className="flex flex-col gap-lg">
          <p className="text-eyebrow text-text-signal uppercase">Fraud cases reported a year</p>
          <dl className="flex flex-col gap-lg">
            {indiaCases.map((c) => (
              <div
                key={c.year}
                className="relative flex items-baseline justify-between gap-md pb-lg"
              >
                <dt className="text-label text-text-secondary">{c.year}</dt>
                <dd className="font-display text-heading-3 text-text-display">
                  {c.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-3 rounded-xs bg-bg-surface"
                  >
                    <span
                      className={`block h-full rounded-xs ${c.bar}`}
                      style={{ width: `${String((c.lakh / mostCases) * 100)}%` }}
                    />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="flex flex-col gap-lg">
        <div className="flex max-w-[45rem] flex-col gap-sm" data-reveal>
          <h3 className="font-display text-heading-3 text-text-display">Come prepared</h3>
          <p className="text-body text-text-secondary">
            Problem statements are revealed minutes before the timer starts. Arrive fluent in these
            four areas.
          </p>
        </div>
        <div className="grid gap-lg md:grid-cols-2">
          {areas.map((a, i) => (
            <Card
              key={a.title}
              eyebrow={`Area ${String(i + 1)}`}
              title={a.title}
              highlight={i === 0}
            >
              {a.body}
            </Card>
          ))}
        </div>
        <ModelTuner />
      </div>

      <div className="flex flex-col gap-lg border-t border-border-default pt-xl" data-reveal>
        <h3 className="font-display text-heading-3 text-text-display">Judging criteria</h3>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border-default bg-border-default lg:grid-cols-4">
          {event.judgingCriteria.map((criterion) => (
            <li
              key={criterion}
              className="flex items-center gap-sm bg-bg-canvas p-md text-label text-text-primary sm:p-lg"
            >
              <NodeDot />
              {criterion}
            </li>
          ))}
        </ul>
        {/* Wording from the event brochure. */}
        <div className="grid gap-md text-body text-text-secondary lg:grid-cols-2 lg:gap-3xl">
          <p>
            Each team will be assessed against a clearly defined set of performance parameters,
            ensuring that innovation is measured not merely by the sophistication of an idea, but by
            its practical relevance and potential for real-world application.
          </p>
          <p>
            To ensure a fair, rigorous, and industry-oriented evaluation process, FinForge will
            divide participating teams into four dedicated evaluation groups, each overseen by a
            panel of experts with domain expertise in Artificial Intelligence, Financial Technology,
            and related industry verticals.
          </p>
        </div>
      </div>
    </Section>
  );
}
