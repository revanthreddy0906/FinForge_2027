import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Footer } from "@/components/home/footer";
import { SiteNav } from "@/components/site-nav";
import { FraudMeter } from "@/components/case/fraud-meter";
import { CaseSection } from "@/components/lab/case-section";
import { LabSection } from "@/components/lab/lab-section";
import { ModelTuner } from "@/components/lab/model-tuner";
import { SectionHeader } from "@/components/ui/section-header";
import { VaultRoom } from "@/components/vault/vault-room";
import { WorldBackdrop } from "@/components/world/backdrop";
import { Finale } from "@/components/world/finale";
import { ShieldScene } from "@/components/world/scenes";
import { collegeName } from "@/config/colleges";
import { vault, vaultCases } from "@/config/vault";
import { vaultBoard, type BoardRow } from "@/lib/server/vault";

export const metadata: Metadata = {
  title: "Fraud Lab · FinForge 2027",
  description:
    "Spot the scam in 60 seconds, tune a fraud model and crack the vault for your college. From FinForge 2027, the fraud detection and cybersecurity hackathon in Hyderabad.",
  alternates: { canonical: "/lab" },
};

const parts = [
  ["#case", "The 60-second case"],
  ["#tuner", "Tune the model"],
  ["#vault", "Crack the vault"],
] as const;

async function load(): Promise<BoardRow[] | null> {
  try {
    return await vaultBoard();
  } catch {
    return null;
  }
}

async function Board() {
  // Read at request time only: never during the build, which has no database.
  await connection();
  const board = await load();
  if (!board) {
    return (
      <p className="text-body text-text-secondary">
        The board couldn&apos;t load. Refresh in a minute. Your digits are safe on this device.
      </p>
    );
  }
  const rows = board.flatMap((r) => {
    const name = collegeName(r.collegeId);
    return name ? [{ ...r, name }] : [];
  });
  if (rows.length === 0) {
    return (
      <p className="text-body text-text-secondary">
        Nobody is on the board yet. Solve a case and put your college first.
      </p>
    );
  }
  return (
    <table className="w-full border-collapse text-left tabular-nums">
      <caption className="sr-only">Colleges ranked by cases solved</caption>
      <thead className="text-body-sm text-text-secondary">
        <tr className="border-b border-border-default">
          <th scope="col" className="w-12 py-sm font-normal">
            Rank
          </th>
          <th scope="col" className="px-md py-sm font-normal">
            College
          </th>
          <th scope="col" className="py-sm text-right font-normal">
            Cases solved
          </th>
          <th scope="col" className="hidden py-sm pl-lg text-right font-normal sm:table-cell">
            Investigators
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.collegeId} className="border-b border-border-subtle">
            <td className="py-md font-display text-heading-4 text-text-accent">{i + 1}</td>
            <th scope="row" className="px-md py-md text-label text-text-primary">
              {r.name}
            </th>
            <td className="py-md text-right text-label text-text-primary">{r.solved}</td>
            <td className="hidden py-md pl-lg text-right text-body text-text-secondary sm:table-cell">
              {r.investigators}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function LabPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-xs focus:left-xs focus:z-50 focus:rounded-xs focus:bg-bg-accent focus:px-md focus:py-xs focus:text-label focus:text-text-on-accent"
      >
        Skip to content
      </a>
      <SiteNav />
      <WorldBackdrop />
      <main id="main" className="flex-1">
        <header className="px-gutter pt-2xl md:pt-3xl">
          <div className="mx-auto flex max-w-content flex-col gap-lg">
            <h1 className="font-display text-display-lg text-text-display">Fraud Lab</h1>
            <p className="max-w-[45rem] text-body-lg text-text-secondary">
              Catch a scam in 60 seconds, tune a fraud model, then crack the vault for your college.
            </p>
            <nav aria-label="In the lab">
              <ul className="flex flex-wrap gap-x-xl gap-y-2xs">
                {parts.map(([href, label]) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="inline-flex min-h-11 items-center text-label text-text-accent underline decoration-border-strong underline-offset-8 hover:decoration-current"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <FraudMeter className="pt-xl" />
          </div>
        </header>
        <CaseSection />
        <LabSection id="tuner" labelledBy="tuner-title" veil>
          <ModelTuner />
        </LabSection>
        <LabSection id="vault" labelledBy="vault-title" scene={<ShieldScene />}>
          <div className="flex flex-col gap-lg">
            <SectionHeader
              id="vault-title"
              index="03"
              eyebrow="Vault"
              title="Crack the vault"
              description={`Each case hides a scam. Find every payment in it and you win one digit of the code. There are ${String(vaultCases.length)} digits, and new cases open before the hackathon.`}
            />
            {vault.samples && (
              <p className="w-fit rounded-xs border border-dashed border-border-strong px-sm py-xs text-body-sm text-text-primary">
                Preview: these are sample cases. The real ones, their dates and the college list are
                still to come.
              </p>
            )}
          </div>
          <VaultRoom />
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-3xl">
            <section aria-labelledby="board-title" className="flex flex-col gap-lg">
              <h3 id="board-title" className="font-display text-heading-2 text-text-display">
                College board
              </h3>
              <Suspense
                fallback={<p className="text-body text-text-secondary">Loading the board…</p>}
              >
                <Board />
              </Suspense>
            </section>
            <section
              aria-labelledby="prize-title"
              className="flex flex-col gap-sm self-start rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl"
            >
              <h3 id="prize-title" className="font-display text-heading-3 text-text-display">
                What&apos;s inside
              </h3>
              <p className="text-body text-text-secondary">
                {vault.prize ??
                  "To be announced. Solve the cases now so you're ready when it opens."}
              </p>
            </section>
          </div>
        </LabSection>
        <Finale />
      </main>
      <Footer />
    </>
  );
}
