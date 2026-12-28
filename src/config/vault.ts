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
    title: "Identify the fraudulent message",
    brief: "Three messages arrived this morning. Select the fraudulent one.",
    options: [
      {
        label: "Your courier",
        text: "Your parcel arrives today, 2 to 5 pm. Share the delivery code only once it's in your hands.",
        hint: "This message is genuine. It asks you to keep the code until the parcel arrives.",
      },
      {
        label: "Bank alert",
        text: "Your account closes TONIGHT. Tap this link and update your KYC to keep it open.",
      },
      {
        label: "Your bank",
        text: "₹450 spent on your card at a book fair. Not you? Call the number on the back of your card.",
        hint: "This message is genuine. It directs you to a number you already have, not to a link.",
      },
    ],
    lesson:
      "Urgency combined with a link is a common sign of fraud. Banks do not close accounts overnight.",
  },
  {
    kind: "choice",
    digit: 0,
    title: "Identify the unauthorised payment",
    brief:
      "Meera is a school teacher who is usually asleep by 11 pm. Select the payment she did not make.",
    options: [
      {
        label: "8:05 am",
        text: "Monthly bus pass",
        detail: "Same as last month",
        amount: 1300,
        hint: "Meera buys this pass every month. Look for something out of the ordinary.",
      },
      {
        label: "7:05 pm",
        text: "Biryani for two",
        detail: "Shop QR, her usual phone",
        amount: 640,
        hint: "This is a routine payment from her own phone. Look for something out of the ordinary.",
      },
      {
        label: "9:30 pm",
        text: "Birthday gift to Nani",
        detail: "Saved contact",
        amount: 5000,
        hint: "This is a larger amount, but it went to a saved contact. Consider the time and the device.",
      },
      {
        label: "2:14 am",
        text: "Quick Mart",
        detail: "New phone, first time here",
        amount: 49_900,
      },
    ],
    lesson:
      "An unusual hour, a new device and a large amount. One sign may be a coincidence, but three together strongly suggest fraud.",
  },
  {
    kind: "choice",
    digit: 2,
    title: "How should Arjun respond?",
    brief:
      "Arjun is selling his bicycle. The buyer says the payment is on its way, and this request appears on his phone.",
    request: { from: "Bicycle buyer", amount: 8000, note: "Enter your PIN to receive the money" },
    options: [
      {
        text: "Enter his PIN",
        hint: "This would send ₹8,000 to the buyer. Consider when an app asks for your PIN.",
      },
      { text: "Decline the request" },
      {
        text: "Ask for a smaller request first",
        hint: "A smaller request would still send money to the buyer. Consider when an app asks for your PIN.",
      },
    ],
    lesson: "A PIN is required to send money, never to receive it.",
  },
  {
    kind: "limit",
    digit: 7,
    title: "Set a limit that blocks the fraud",
    brief:
      "Someone else has Sunita's phone. Set a payment limit that allows all of her own payments and blocks the fraudulent ones.",
    max: 50_000,
    step: 1000,
    payments: [
      { who: "Sunita", detail: "Vegetables", amount: 340 },
      { who: "Sunita", detail: "Electricity bill", amount: 2150 },
      { who: "Sunita", detail: "Transfer to her mother", amount: 5000 },
      { who: "Fraudster", detail: "Gift cards", amount: 18_500, thief: true },
      { who: "Fraudster", detail: "New phone", amount: 42_000, thief: true },
    ],
    lesson:
      "If the limit is too high, fraud gets through. If it is too low, genuine payments are blocked. Fraud teams balance the two every day.",
  },
];
