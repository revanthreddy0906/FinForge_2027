import type { CaseFile } from "@/lib/cases/types";

/**
 * The 60-second case on the home page. It is practice, scored in the browser, so its answers can
 * ship with the page (the vault cases' answers can't: see docs/adr/0006-crack-the-vault.md).
 * People, payees and amounts are made up. The scams are common, publicly documented UPI tricks and
 * have nothing to do with the hackathon's problem statements.
 */
export const trainingCase: CaseFile = {
  title: "A Saturday in Hyderabad",
  customer: "Meera, 34, school teacher",
  facts: [
    "Most payments are under ₹3,000, between 7 am and 10 pm",
    "One phone and one SIM for four years",
    "Pays her rent by UPI every month",
  ],
  payments: [
    {
      id: 1,
      time: "7:12 am",
      payee: "Balaji Milk Centre",
      detail: "Shop QR, usual phone",
      amount: 64,
    },
    {
      id: 2,
      time: "8:05 am",
      payee: "Monthly bus pass",
      detail: "Same amount as November",
      amount: 1300,
    },
    {
      id: 3,
      time: "9:41 am",
      payee: "Electricity Officer",
      detail: "Personal UPI ID, opened from an SMS link",
      amount: 10,
    },
    {
      id: 4,
      time: "9:44 am",
      payee: "Electricity Officer",
      detail: "Collect request approved during a phone call",
      amount: 18_500,
    },
    {
      id: 5,
      time: "11:20 am",
      payee: "Lakshmi Medicals",
      detail: "Shop QR, usual phone",
      amount: 842,
    },
    {
      id: 6,
      time: "12:02 pm",
      payee: "KYC Helpdesk",
      detail: "Screen-sharing app was running",
      amount: 4999,
    },
    {
      id: 7,
      time: "1:15 pm",
      payee: "Arjun K",
      detail: "Note says December rent, paid monthly since 2024",
      amount: 12_000,
    },
    {
      id: 8,
      time: "3:30 pm",
      payee: "Rail tickets",
      detail: "New payee, paid inside the rail app",
      amount: 2260,
    },
    {
      id: 9,
      time: "5:48 pm",
      payee: "Cashback Reward",
      detail: "UPI PIN entered to receive ₹2,000",
      amount: 2000,
    },
    {
      id: 10,
      time: "7:05 pm",
      payee: "Charminar Biryani",
      detail: "Shop QR, usual phone",
      amount: 640,
    },
    {
      id: 11,
      time: "9:30 pm",
      payee: "Nani",
      detail: "Saved contact, note says happy birthday",
      amount: 5000,
    },
    {
      id: 12,
      time: "2:14 am",
      payee: "Quick Mart",
      detail: "New phone, SIM replaced 40 minutes earlier",
      amount: 49_900,
    },
  ],
};

/** Why each fraudulent payment is fraud. The keys are the answer. */
export const trainingFrauds: ReadonlyMap<number, string> = new Map([
  [3, "A ₹10 test payment. Scammers check that the account works before asking for more."],
  [4, "Electricity offices don't collect dues through a personal UPI ID or a phone call."],
  [6, "With screen sharing on, the caller can read every PIN and OTP."],
  [9, "You never enter a PIN to receive money. Entering it sends money."],
  [12, "A new phone right after a SIM swap: someone else is now holding her number."],
]);

/** Genuine payments that look odd, and why they're fine. */
export const trainingDecoys: ReadonlyMap<number, string> = new Map([
  [7, "Large, but it's her rent, to the same person every month."],
  [8, "A new payee isn't fraud by itself. She paid from her own phone, inside the app."],
  [11, "Above her usual amount, but it's a saved contact and a birthday."],
]);
