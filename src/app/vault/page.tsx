import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Footer } from "@/components/home/footer";
import { SiteNav } from "@/components/site-nav";
import { VaultRoom } from "@/components/vault/vault-room";
import { collegeName } from "@/config/colleges";
import { vault, vaultCases } from "@/config/vault";
import { vaultBoard, type BoardRow } from "@/lib/server/vault";

export const metadata: Metadata = {
  title: "Crack the vault · FinForge 2027",
  description:
    "Solve fraud cases, win the digits of the vault code and move your college up the board. From FinForge 2027, the fraud detection and cybersecurity hackathon in Hyderabad.",
  alternates: { canonical: "/vault" },
};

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

export default function VaultPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-xs focus:left-xs focus:z-50 focus:rounded-xs focus:bg-bg-accent focus:px-md focus:py-xs focus:text-label focus:text-text-on-accent"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="hero-glow flex-1 px-gutter py-2xl md:py-3xl">
        <div className="mx-auto flex max-w-content flex-col gap-3xl">
          <header className="flex max-w-[45rem] flex-col gap-md">
            <h1 className="font-display text-display-lg text-text-display">Crack the vault</h1>
            <p className="text-body-lg text-text-secondary">
              Each case hides a scam. Find every payment in it and you win one digit of the code.
              There are {vaultCases.length} digits, and new cases open before the hackathon.
            </p>
            {vault.samples && (
              <p className="w-fit rounded-xs border border-dashed border-border-strong px-sm py-xs text-body-sm text-text-primary">
                Preview: these are sample cases. The real ones, their dates and the college list are
                still to come.
              </p>
            )}
          </header>
          <VaultRoom />
          <div className="grid gap-2xl lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-3xl">
            <section aria-labelledby="board-title" className="flex flex-col gap-lg">
              <h2 id="board-title" className="font-display text-heading-2 text-text-display">
                College board
              </h2>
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
              <h2 id="prize-title" className="font-display text-heading-3 text-text-display">
                What&apos;s inside
              </h2>
              <p className="text-body text-text-secondary">
                {vault.prize ??
                  "To be announced. Solve the cases now so you're ready when it opens."}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
