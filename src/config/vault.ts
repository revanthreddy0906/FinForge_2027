import type { CaseFile } from "@/lib/cases/types";

export interface VaultCase {
  no: number;
  title: string;
  /** The statement once the case is open, otherwise null and the page shows it locked. */
  file: CaseFile | null;
  /** When a locked case opens, once decided, e.g. "11 January". */
  opensLabel: string | null;
}

/**
 * Crack the vault: each case solved gives one digit of the code. The answers and digits are only in
 * the database (docs/adr/0006-crack-the-vault.md), because this repository is public. A case is
 * playable when it has a `file` here AND `is_open` is true in private.vault_cases.
 *
 * TODO: both cases are SAMPLES written for the preview. The club still has to pick who writes and
 * checks the real ones, and nothing here may hint at the hackathon's problem statements.
 * TODO: opening dates for the locked cases (the idea is one about every two weeks until March).
 */
export const vault = {
  /** TODO: what solvers win (a reserved team slot, early registration, or a place on the board). */
  prize: null as string | null,
  /** While true the page says the cases are samples. */
  samples: true as boolean,
} as const;

export const vaultCases: readonly VaultCase[] = [
  {
    no: 1,
    title: "The kirana counter",
    opensLabel: null,
    file: {
      title: "The kirana counter",
      customer: "Ramesh, 51, runs a grocery shop in Kukatpally",
      facts: [
        "His soundbox reads out every payment customers make",
        "Buys rice from the same trader every week",
        "Pays his bills himself, inside his bill app",
      ],
      payments: [
        {
          id: 1,
          time: "8:20 am",
          payee: "Customer",
          detail: "Shop QR, soundbox read it out",
          amount: 186,
          credit: true,
        },
        {
          id: 2,
          time: "9:05 am",
          payee: "Sri Venkateswara Traders",
          detail: "Rice, same UPI ID for nine months",
          amount: 14_200,
        },
        {
          id: 3,
          time: "10:30 am",
          payee: "Soundbox Service Desk",
          detail: "Caller asked him to approve a request to renew the device",
          amount: 2500,
        },
        {
          id: 4,
          time: "11:15 am",
          payee: "Customer",
          detail: "Shop QR, soundbox read it out",
          amount: 950,
          credit: true,
        },
        {
          id: 5,
          time: "12:40 pm",
          payee: "Refund to a customer",
          detail: "Customer showed a screenshot of ₹4,000 sent by mistake",
          amount: 4000,
        },
        {
          id: 6,
          time: "1:10 pm",
          payee: "Customer",
          detail: "Wedding order, soundbox read it out",
          amount: 4350,
          credit: true,
        },
        {
          id: 7,
          time: "2:45 pm",
          payee: "Merchant Verify",
          detail: "Scanned a QR code sent on WhatsApp",
          amount: 1,
        },
        {
          id: 8,
          time: "2:47 pm",
          payee: "Merchant Verify",
          detail: "Scanned the same QR code again",
          amount: 24_999,
        },
        {
          id: 9,
          time: "4:00 pm",
          payee: "Electricity bill",
          detail: "Paid in his bill app, consumer number matches",
          amount: 6800,
        },
        {
          id: 10,
          time: "6:25 pm",
          payee: "Sri Venkateswara Trader",
          detail: "New UPI ID, message said the account had changed",
          amount: 13_150,
        },
        {
          id: 11,
          time: "7:50 pm",
          payee: "Lakshmi",
          detail: "Saved contact, his wife",
          amount: 500,
        },
        {
          id: 12,
          time: "9:40 pm",
          payee: "Customer",
          detail: "Shop QR, soundbox read it out",
          amount: 1780,
          credit: true,
        },
      ],
    },
  },
  {
    no: 2,
    title: "The first salary",
    opensLabel: null,
    file: {
      title: "The first salary",
      customer: "Karthik, 22, two months into his first job",
      facts: [
        "Shares a flat in Miyapur with two friends",
        "Has never taken a loan",
        "Wants a flat of his own and some extra income",
      ],
      payments: [
        {
          id: 1,
          day: "1 Dec",
          time: "10:00 am",
          payee: "Salary",
          detail: "From his employer, same as last month",
          amount: 32_000,
          credit: true,
        },
        {
          id: 2,
          day: "1 Dec",
          time: "6:20 pm",
          payee: "Rohit",
          detail: "Rent share, same as last month",
          amount: 8000,
        },
        {
          id: 3,
          day: "2 Dec",
          time: "9:15 am",
          payee: "Placement Verification Cell",
          detail: "Fee to confirm an interview slot",
          amount: 1499,
        },
        {
          id: 4,
          day: "2 Dec",
          time: "8:40 pm",
          payee: "Movie tickets",
          detail: "Paid inside the ticket app",
          amount: 349,
        },
        {
          id: 5,
          day: "3 Dec",
          time: "11:05 am",
          payee: "QuickRupee Loan",
          detail: "He installed the app but never applied",
          amount: 3000,
          credit: true,
        },
        {
          id: 6,
          day: "3 Dec",
          time: "11:50 am",
          payee: "QuickRupee Recovery",
          detail: "Paid after a call that mentioned his contacts",
          amount: 5200,
        },
        {
          id: 7,
          day: "4 Dec",
          time: "1:30 pm",
          payee: "Irani Chai",
          detail: "Shop QR, usual phone",
          amount: 120,
        },
        {
          id: 8,
          day: "5 Dec",
          time: "7:10 pm",
          payee: "Flat owner, advance",
          detail: "Owner is abroad, flat seen only in photos",
          amount: 15_000,
        },
        {
          id: 9,
          day: "6 Dec",
          time: "8:45 am",
          payee: "Rail tickets",
          detail: "New payee, paid inside the rail app",
          amount: 2360,
        },
        {
          id: 10,
          day: "6 Dec",
          time: "9:30 pm",
          payee: "Review Task Payout",
          detail: "Paid for rating three hotels on a chat group",
          amount: 150,
          credit: true,
        },
        {
          id: 11,
          day: "6 Dec",
          time: "10:55 pm",
          payee: "Review Task Upgrade",
          detail: "Deposit to unlock higher-paying tasks",
          amount: 9000,
        },
        {
          id: 12,
          day: "7 Dec",
          time: "10:30 am",
          payee: "Amma",
          detail: "Saved contact, more than he usually sends",
          amount: 10_000,
        },
      ],
    },
  },
  { no: 3, title: "Case 3", opensLabel: null, file: null },
  { no: 4, title: "Case 4", opensLabel: null, file: null },
  { no: 5, title: "Case 5", opensLabel: null, file: null },
];

export const openCaseNumbers: ReadonlySet<number> = new Set(
  vaultCases.filter((c) => c.file !== null).map((c) => c.no),
);
