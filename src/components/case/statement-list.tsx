import type { PaymentVerdict } from "@/lib/cases/score";
import type { CasePayment } from "@/lib/cases/types";
import { formatINR } from "@/lib/format-inr";

export interface RevealedPayment {
  verdict: PaymentVerdict;
  why?: string;
}

const verdicts = new Map<PaymentVerdict, { label: string; tone: string }>([
  ["caught", { label: "Caught", tone: "text-text-accent" }],
  ["missed", { label: "Missed fraud", tone: "text-text-danger" }],
  ["blocked", { label: "Genuine, blocked", tone: "text-text-display" }],
  ["cleared", { label: "Genuine", tone: "text-text-muted" }],
]);

function PaymentText({ payment: p }: { payment: CasePayment }) {
  return (
    <>
      <span className="col-start-1 row-start-1 text-body-sm text-text-muted sm:row-span-2">
        {p.day && <span className="sm:block">{p.day} </span>}
        {p.time}
      </span>
      <span className="col-start-1 row-start-2 text-label text-text-primary sm:col-start-2 sm:row-start-1">
        {p.payee}
      </span>
      <span
        className={`col-start-2 row-start-2 text-right text-label tabular-nums sm:col-start-3 sm:row-start-1 sm:min-w-24 ${p.credit ? "text-text-signal" : "text-text-display"}`}
      >
        {p.credit && (
          <>
            <span aria-hidden="true">+</span>
            <span className="sr-only">received </span>
          </>
        )}
        {formatINR(p.amount)}
      </span>
      <span className="col-span-2 row-start-3 text-body-sm text-text-secondary sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:pr-20">
        {p.detail}
      </span>
    </>
  );
}

const row =
  "relative grid w-full grid-cols-[1fr_auto] gap-x-md gap-y-2xs px-md py-sm text-left font-mono sm:grid-cols-[5.5rem_1fr_auto] sm:px-lg";

interface StatementListProps {
  payments: readonly CasePayment[];
  flagged: ReadonlySet<number>;
  onToggle: (id: number) => void;
  disabled?: boolean;
  /** Set once the case is over: every row shows how it went instead of being a button. */
  reveal?: (id: number) => RevealedPayment;
  label: string;
}

/** The statement as a ledger. Tapping a payment stamps it as fraud; tapping again lifts the stamp. */
export function StatementList({
  payments,
  flagged,
  onToggle,
  disabled = false,
  reveal,
  label,
}: StatementListProps) {
  return (
    <ol aria-label={label} className="divide-y divide-border-subtle">
      {payments.map((p) => {
        if (reveal) {
          const { verdict, why } = reveal(p.id);
          const v = verdicts.get(verdict);
          return (
            <li key={p.id} className={row}>
              <PaymentText payment={p} />
              <span className="col-span-2 row-start-4 flex flex-col gap-2xs pt-2xs font-body sm:col-start-2 sm:row-start-3">
                <span className={`text-label ${v?.tone ?? ""}`}>{v?.label}</span>
                {why && <span className="text-body-sm text-text-primary">{why}</span>}
              </span>
            </li>
          );
        }
        const on = flagged.has(p.id);
        return (
          <li key={p.id}>
            <button
              type="button"
              aria-pressed={on}
              disabled={disabled}
              onClick={() => {
                onToggle(p.id);
              }}
              className={`${row} cursor-pointer touch-manipulation transition-colors duration-(--duration-instant) hover:bg-bg-surface focus-visible:-outline-offset-2 disabled:cursor-default ${on ? "bg-bg-surface" : ""}`}
            >
              <PaymentText payment={p} />
              {on && (
                <span
                  aria-hidden="true"
                  className="case-stamp absolute top-1.5 right-md origin-top-right rounded-xs border-2 border-border-danger bg-bg-deep/85 px-sm py-2xs font-display text-label text-text-danger max-sm:scale-90 sm:top-1/2 sm:right-34 sm:-mt-md"
                >
                  Fraud
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
