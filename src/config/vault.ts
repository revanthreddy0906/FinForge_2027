/**
 * Crack the vault (/vault): four quick games, one PIN digit each. Kept simple on purpose, so it runs
 * entirely in the browser and saves nothing about the player. The answers ship with the page, so
 * don't attach a prize to it.
 *
 * All names, messages and payments are made up. Nothing here may hint at the problem statements.
 */
interface GameBase {
  /** The PIN digit this game gives. */
  digit: number;
  title: string;
  brief: string;
  /** Shown once solved: the one thing to remember. */
  lesson: string;
}

export interface ChoiceOption {
  /** Small line above: a sender, or the time of a payment. */
  label?: string;
  text: string;
  /** Small line below. */
  detail?: string;
  amount?: number;
  /** Shown when picked, on every option except the answer. */
  hint?: string;
}

export interface ChoiceGame extends GameBase {
  kind: "choice";
  /** Something to look at above the options: a payment request on a phone. */
  request?: { from: string; amount: number; note: string };
  options: readonly ChoiceOption[];
}

export interface LimitPayment {
  who: string;
  detail: string;
  amount: number;
  thief?: true;
}

export interface LimitGame extends GameBase {
  kind: "limit";
  max: number;
  step: number;
  payments: readonly LimitPayment[];
}

export type VaultGame = ChoiceGame | LimitGame;

/** The digits spell the year of the event. */
export const vaultGames: readonly VaultGame[] = [
  {
    kind: "choice",
    digit: 2,
    title: "Which message is the scam?",
    brief: "Three texts arrived this morning. Tap the fake one.",
    options: [
      {
        label: "Your courier",
        text: "Your parcel arrives today, 2 to 5 pm. Share the delivery code only once it's in your hands.",
        hint: "That one is fine. It tells you to keep the code until the parcel arrives.",
      },
      {
        label: "Bank alert",
        text: "Your account closes TONIGHT. Tap this link and update your KYC to keep it open.",
      },
      {
        label: "Your bank",
        text: "₹450 spent on your card at a book fair. Not you? Call the number on the back of your card.",
        hint: "That one is fine. It sends you to a number you already have, not to a link.",
      },
    ],
    lesson: "Hurry plus a link is the oldest trick there is. Banks don't close accounts overnight.",
  },
  {
    kind: "choice",
    digit: 0,
    title: "Which payment isn't Meera's?",
    brief: "Meera is a school teacher who sleeps by eleven. Tap the payment a thief made.",
    options: [
      {
        label: "8:05 am",
        text: "Monthly bus pass",
        detail: "Same as last month",
        amount: 1300,
        hint: "She buys that pass every month. Look for something out of character.",
      },
      {
        label: "7:05 pm",
        text: "Biryani for two",
        detail: "Shop QR, her usual phone",
        amount: 640,
        hint: "Just dinner, from her own phone. Look for something out of character.",
      },
      {
        label: "9:30 pm",
        text: "Birthday gift to Nani",
        detail: "Saved contact",
        amount: 5000,
        hint: "A big one, but it went to someone she knows. Look at the time and the phone.",
      },
      {
        label: "2:14 am",
        text: "Quick Mart",
        detail: "New phone, first time here",
        amount: 49_900,
      },
    ],
    lesson: "Odd hour, new phone, huge amount. One clue can be chance. Three together is fraud.",
  },
  {
    kind: "choice",
    digit: 2,
    title: "Arjun is selling his bicycle. What should he do?",
    brief: "The buyer says the money is on its way, and this pops up on Arjun's phone.",
    request: { from: "Bicycle buyer", amount: 8000, note: "Enter your PIN to receive the money" },
    options: [
      {
        text: "Enter his PIN",
        hint: "That would send ₹8,000 to the buyer. When does an app ask for your PIN?",
      },
      { text: "Decline it" },
      {
        text: "Ask for a smaller request first",
        hint: "A small one is still a payment going out. When does an app ask for your PIN?",
      },
    ],
    lesson: "Your PIN only ever sends money. You never need it to receive any.",
  },
  {
    kind: "limit",
    digit: 7,
    title: "Set the limit that stops the thief",
    brief:
      "Someone has Sunita's phone. Drag the limit so all her own payments go through and the thief's don't.",
    max: 50_000,
    step: 1000,
    payments: [
      { who: "Sunita", detail: "Vegetables", amount: 340 },
      { who: "Sunita", detail: "Electricity bill", amount: 2150 },
      { who: "Sunita", detail: "Money for her mother", amount: 5000 },
      { who: "Thief", detail: "Gift cards", amount: 18_500, thief: true },
      { who: "Thief", detail: "New phone", amount: 42_000, thief: true },
    ],
    lesson:
      "Too loose and the thief gets paid. Too tight and Sunita can't pay her bills. Fraud teams balance the two all day.",
  },
];
