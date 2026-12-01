import type { CSSProperties } from "react";
import { event, teamSizeLabel, venueLabel } from "@/config/event";
import { BinaryRain } from "../brand/binary-rain";
import { LockIcon } from "../brand/lock-icon";
import { BrandTagline, LogoLockup } from "../brand/logo";
import { NodeDot } from "../brand/node-dot";
import { Badge } from "../ui/badge";
import { ButtonLink } from "../ui/button";

const statusBadge = {
  "coming-soon": { tone: "neutral", label: "Registration opens soon" },
  open: { tone: "accent", label: "Registrations open" },
  closed: { tone: "danger", label: "Registrations closed" },
} as const;

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * Hero: the logo itself, unlocking over the binary rain, as in the artwork. Everything is in
 * the HTML from the start; CSS staggers it in (transform and opacity only), and the lockup's
 * own shackle lift and circuit reveal run inside the SVG.
 */
export function Hero() {
  const badge = statusBadge[event.registration];
  const facts = [
    ["When", event.dateLabel],
    ["Where", venueLabel],
    ["Teams", teamSizeLabel],
  ] as const;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-glow relative isolate overflow-hidden px-gutter pt-xl pb-3xl md:pt-2xl md:pb-4xl"
    >
      <BinaryRain className="-z-10" />
      <div className="mx-auto flex max-w-content flex-col items-center gap-lg text-center">
        <div className="hero-rise flex flex-col items-center gap-md" style={i(0)}>
          <Badge tone={badge.tone}>{badge.label}</Badge>
          <p className="text-eyebrow text-text-signal uppercase">{event.organiser} presents</p>
        </div>
        <h1 id="hero-title" className="w-full">
          <LogoLockup animated className="mx-auto h-auto w-full max-w-[22rem] md:max-w-[36rem]" />
        </h1>
        <BrandTagline className="hero-rise leading-relaxed max-w-[22rem] text-[0.75rem] tracking-[0.12em] text-balance sm:max-w-none sm:text-body-sm md:text-body-lg md:tracking-[0.16em]" />
        <p
          className="hero-lift max-w-[40rem] text-body-lg text-pretty text-text-secondary"
          style={i(3)}
        >
          {event.format}: two days and a {String(event.hackathonHours)}-hour hackathon on fraud
          detection and cybersecurity. Only {String(event.teamCount)} teams. Build the systems that
          keep money safe.
        </p>
        {/*
          The facts as three chips on one circuit bus: a trace runs through every chip (across on
          wide screens, down the left on phones) and each label starts at a lit node.
        */}
        <dl
          className="hero-rise fact-bus relative grid w-full max-w-[46rem] gap-md sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-md"
          style={i(4)}
        >
          {facts.map(([k, v]) => (
            <div
              key={k}
              className="fact-chip relative flex flex-col gap-2xs rounded-md border border-border-default bg-bg-deep/85 py-md pr-lg pl-xl text-left sm:items-center sm:px-lg sm:text-center"
            >
              <dt className="flex items-center gap-xs text-eyebrow text-text-signal uppercase">
                <NodeDot className="circuit-node-pulse" />
                {k}
              </dt>
              <dd className="text-label text-text-display">{v}</dd>
            </div>
          ))}
        </dl>
        <div
          className="hero-rise flex w-full flex-col justify-center gap-sm sm:w-auto sm:flex-row sm:flex-wrap"
          style={i(5)}
        >
          {event.registration !== "closed" ? (
            <ButtonLink
              href={event.registrationPath}
              arrow={false}
              className="hero-cta whitespace-nowrap"
            >
              <span className="flex items-center gap-sm">
                <LockIcon />
                Register your team
              </span>
            </ButtonLink>
          ) : (
            <ButtonLink href="#timeline" className="whitespace-nowrap">
              Get the timeline
            </ButtonLink>
          )}
          <ButtonLink href="#faq" variant="ghost" className="whitespace-nowrap">
            <span className="text-eyebrow uppercase">Read the FAQ</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
