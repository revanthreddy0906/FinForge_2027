import Link from "next/link";
import { trainingCase } from "@/config/training-case";
import { formatINR } from "@/lib/format-inr";

/** The last payment on the training statement: the one that empties the account. */
const lastPayment = trainingCase.payments[trainingCase.payments.length - 1];

/**
 * The home page's one pointer to the Fraud Lab: a single payment and the question it leaves open.
 * A slim band under the hero, so the page reads on as before.
 */
export function LabTeaser() {
  if (!lastPayment) return null;
  return (
    <aside aria-label="Fraud Lab" className="border-y border-border-default bg-bg-deep px-gutter">
      <Link
        href="/lab#case"
        prefetch={false}
        className="lab-teaser group mx-auto grid max-w-content items-center gap-lg py-xl md:grid-cols-[auto_1fr_auto] md:gap-2xl"
      >
        <span className="relative flex w-full max-w-80 items-baseline justify-between gap-lg rounded-xs border border-border-strong bg-bg-canvas px-md py-md font-mono md:w-72">
          <span className="text-body-sm text-text-secondary">{lastPayment.time}</span>
          <span className="text-heading-4 text-text-display tabular-nums">
            {formatINR(lastPayment.amount)}
          </span>
          <span
            aria-hidden="true"
            className="lab-teaser-stamp absolute -top-5 right-md rounded-xs border-2 border-border-danger bg-bg-deep px-sm py-2xs font-display text-label text-text-danger"
          >
            Fraud?
          </span>
        </span>
        <span className="flex flex-col gap-2xs">
          <span className="font-display text-heading-4 text-balance text-text-display">
            Meera was asleep when this left her account.
          </span>
          <span className="text-body text-text-secondary">
            The scam started that morning. You have 60 seconds to find where.
          </span>
        </span>
        <span className="flex items-center gap-xs font-display text-button text-text-accent">
          <span className="underline decoration-border-strong underline-offset-8 group-hover:decoration-current">
            Open the Fraud Lab
          </span>
          <span
            aria-hidden="true"
            className="transition-transform duration-(--duration-fast) ease-standard motion-safe:group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </aside>
  );
}
