import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BinaryRain } from "@/components/brand/binary-rain";
import { CircuitTraces } from "@/components/brand/circuit-traces";
import { BrandTagline, LogoHorizontal, LogoLockup } from "@/components/brand/logo";
import { PadlockMark } from "@/components/brand/padlock";
import { ButtonLink } from "@/components/ui/button";
import { tokens } from "@/design/tokens";

export const metadata: Metadata = {
  title: "Brand preview · FinForge 2027",
  robots: { index: false, follow: false },
};

/**
 * Development-only brand sheet: palette, type, logo and motion pieces in one place for review.
 * Production builds return 404, so it never ships.
 */

const SWATCHES = [
  ["forest/950", "Deep Forest Green", "#002b24"],
  ["emerald/800", "Dark Emerald Green", "#0d4b3c"],
  ["teal/400", "Teal Green", "#5ac0a0"],
  ["mint/300", "Neon Mint Green", "#58f3ce"],
  ["lime/400", "Lime Green", "#85bc78"],
  ["sage/300", "Sage Green", "#a7daa2"],
  ["peach/100", "Pale Peach", "#fee0c6"],
  ["cream/50", "Warm Cream", "#fbe6cb"],
  ["blackish/950", "Blackish Green", "keyhole cut-out, inferred"],
] as const;

const primitives = new Map<string, string>(Object.entries(tokens.primitives));

export default function BrandPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="flex-1">
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,var(--color-bg-raised),var(--color-bg-canvas)_70%)] px-gutter py-section">
        <BinaryRain className="-z-10" />
        <div className="mx-auto flex max-w-content flex-col items-center gap-lg text-center">
          <LogoLockup animated className="w-full max-w-[44rem]" />
          <BrandTagline className="text-[0.8125rem] tracking-[0.18em] md:text-body-lg" />
        </div>
      </section>

      <div className="mx-auto flex max-w-content flex-col gap-3xl px-gutter py-section">
        <section className="flex flex-col gap-lg">
          <p className="text-eyebrow text-text-signal uppercase">Palette · sampled from the logo</p>
          <ul className="grid grid-cols-2 gap-md md:grid-cols-3 xl:grid-cols-5">
            {SWATCHES.map(([token, name, sample]) => (
              <li key={token} className="flex flex-col gap-xs">
                <span
                  className="h-16 rounded-sm border border-border-default"
                  style={{ background: primitives.get(token) }}
                />
                <span className="text-body-sm text-text-primary">{name}</span>
                <span className="text-mono text-text-muted">
                  {primitives.get(token)} · {token}
                </span>
                <span className="text-mono text-text-muted">sample {sample}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-md">
          <p className="text-eyebrow text-text-signal uppercase">Type</p>
          <h1 className="font-display text-display-lg text-text-display">FinForge 2027</h1>
          <h2 className="font-display text-heading-1 text-text-display">Fraud detection, forged</h2>
          <h3 className="font-display text-heading-3 text-text-primary">Prize pool</h3>
          <p className="font-display text-numeral text-text-accent">₹3,00,000</p>
          <p className="max-w-[40rem] text-body-lg text-text-secondary">
            Inter carries the body copy: a 24-hour hackathon on fraud detection and cybersecurity at
            JHCC, Hyderabad, 20–21 March 2027.
          </p>
          <p className="text-mono text-text-signal">REG-FF27-0042 · 23:59:41 · TEAM OF 4</p>
          <div className="flex flex-wrap gap-md">
            <ButtonLink href="/register">Register your team</ButtonLink>
            <ButtonLink href="/statements" variant="secondary">
              Problem statements
            </ButtonLink>
          </div>
        </section>

        <section className="flex flex-col gap-lg">
          <p className="text-eyebrow text-text-signal uppercase">Logo variants</p>
          <div className="flex flex-wrap items-center gap-2xl">
            <LogoHorizontal />
            <PadlockMark className="h-20 w-auto" label="FinForge" />
            <PadlockMark className="h-20 w-auto" motion="unlock" label="FinForge, unlocking" />
          </div>
          <CircuitTraces className="w-full max-w-[40rem]" />
        </section>
      </div>
    </main>
  );
}
