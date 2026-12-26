/**
 * Every FinForge 2027 event fact lives here. Change a date or the registration
 * state with a one-line edit; components never hard-code these values.
 * Never put guessed values here: unknown facts stay `null` and the UI shows "TBA".
 */

export type RegistrationState = "coming-soon" | "open" | "closed";

const registrationStates: readonly RegistrationState[] = ["coming-soon", "open", "closed"];

/**
 * The registration state is set below. NEXT_PUBLIC_REGISTRATION_STATE can override it for a
 * staging preview or the end-to-end tests (for example "open"); leave it unset in production.
 */
function registrationState(fallback: RegistrationState): RegistrationState {
  const override = process.env.NEXT_PUBLIC_REGISTRATION_STATE;
  return registrationStates.find((s) => s === override) ?? fallback;
}

export interface TimelineEntry {
  readonly title: string;
  readonly description: string;
  /** ISO date (YYYY-MM-DD) once fixed, otherwise null. */
  readonly date: string | null;
  /** Shown when `date` is null. */
  readonly dateLabel: string;
}

export interface HackathonStage {
  readonly title: string;
  readonly description: string;
  /** Clock time once confirmed (e.g. "7 AM"), otherwise null and the page shows "Time TBA". */
  readonly time: string | null;
}

export const event = {
  name: "FinForge 2027",
  organiser: "CBIT FinFoundry",
  organiserDescription: "the financial club of CBIT",
  tagline: "Plan · Build · Earn · Inspire",
  theme: "Fraud detection and cybersecurity",
  headline: "Where the future of finance gets built",
  /** How the event describes itself: a two-day festival around a 24-hour hackathon. */
  format: "Hyderabad's biggest AI x FinTech innovation festival",
  durationDays: 2,
  hackathonHours: 24,
  /**
   * Teams that compete, from the event document. Display only: the registration cap is
   * private.event_settings.max_teams in the database. TODO: confirm whether to set that cap to 75.
   */
  teamCount: 75,
  /** Engineering colleges across Telangana the participants come from (event brochure, Dec 2026). */
  collegeCount: 50,

  /** ISO dates (YYYY-MM-DD) from the official event document. */
  startDate: "2027-03-20" as string | null,
  endDate: "2027-03-21" as string | null,
  dateLabel: "20–21 March 2027",
  shortDateLabel: "20–21 Mar 2027",

  venue: {
    name: "Jubilee Hills Convention Centre",
    city: "Hyderabad",
    address: "1031, Rd No. 51, Silent Valley Hills, Jubilee Hills, Hyderabad, Telangana 500033",
  },

  /** Every team has exactly this many members, leader included. Mirrors the database rule. */
  team: { size: 5 },

  /** Engineering colleges only: current students, or graduates from this year onwards. */
  eligibility: { earliestGraduationYear: 2025 },

  /**
   * Registration fee, charged per team member when the team registers (Razorpay). The server
   * multiplies this by the member count saved in the database, never by anything the browser sends.
   */
  fee: { perMemberRupees: 699 },
  /** Minutes an unpaid registration keeps its team name and emails. Mirrors the database setting. */
  paymentHoldMinutes: 30,

  /** Rupees. */
  prizePool: 300_000,
  prizeExtras: "API credits and curated prizes from our partners",
  /**
   * The pool is split equally between the problem statements (all under the one theme above);
   * each has a winner and a runner-up.
   */
  statementPrizes: { statements: 4, winnerRupees: 50_000, runnerUpRupees: 25_000 },
  /** Teams are judged in this many groups, each with its own expert panel. */
  judgingPanelCount: 4,

  // TODO: registration open/close dates. Flip this to "open" when registration starts.
  registration: registrationState("coming-soon"),
  registrationPath: "/register",

  /** Judging criteria, in the order the event document lists them. */
  judgingCriteria: ["Financial impact", "Technical rigor", "Responsible AI", "Deployability"],

  // TODO: tracks and problem statements (to be released; revealed when the timer starts).
  tracks: null as null | readonly { title: string; description: string }[],

  // TODO: sponsors.
  sponsors: [] as readonly { name: string; url: string }[],

  /** Organizer contacts from the event document, in the order they should appear. */
  contacts: [
    {
      name: "Pranathi Vemuri",
      role: "Organiser",
      phone: "+919866649095",
      phoneLabel: "+91 98666 49095",
    },
    {
      name: "Revanth Reddy",
      role: "Organiser",
      phone: "+919866403464",
      phoneLabel: "+91 98664 03464",
    },
  ],

  instagram: { handle: "cbit_finfoundry", url: "https://www.instagram.com/cbit_finfoundry/" },

  /** Steps before the event. The hackathon itself is `hackathonStages`. */
  timeline: [
    {
      title: "Registrations open",
      description: "Team leaders register teams of exactly 5 members.",
      date: null,
      dateLabel: "Date TBA",
    },
    {
      title: "Registrations close",
      description: "Last day to register and finalise your team.",
      date: null,
      dateLabel: "Date TBA",
    },
  ] satisfies readonly TimelineEntry[],

  /**
   * When the hackathon timer starts, with the IST offset, e.g. "2027-03-20T09:00:00+05:30".
   * While null, the home page counter runs to the start of `startDate` instead.
   * TODO: confirm the start time.
   */
  hackathonStartsAt: null as string | null,

  /**
   * The hackathon in order, from the final conference brochure (pages 8 and 9).
   * TODO: every null time is unconfirmed; the page shows "Time TBA".
   */
  hackathonStages: [
    {
      title: "Panel",
      time: null,
      description:
        "There's no screening round. Your team is placed at random in one of four panels.",
    },
    {
      title: "Timer starts",
      time: null,
      description: "Your clock starts the moment your team gets its problem statement.",
    },
    {
      title: "Build",
      time: null,
      description: "Design, code and test your solution through the day and night.",
    },
    {
      title: "Submit",
      time: "7 AM",
      description: "Hand in your project by 7 AM sharp.",
    },
    {
      title: "Judges join",
      time: null,
      description: "The expert judges for your panel arrive to see what you've built.",
    },
    {
      title: "Pitch",
      time: null,
      description: "You get 5 minutes to present, then 5 minutes of questions from the judges.",
    },
    {
      title: "Awards",
      time: null,
      description: "Four winning teams take ₹50,000 each, and four runners-up take ₹25,000 each.",
    },
    {
      title: "Networking",
      time: null,
      description: "Meet people from the industry and talk about what you made.",
    },
  ] satisfies readonly HackathonStage[],
} as const;

export const venueLabel = `${event.venue.name}, ${event.venue.city}`;
export const teamSizeLabel = `${String(event.team.size)} members`;
/** Prize money for one problem statement, in rupees. */
export const prizePerStatement =
  event.statementPrizes.winnerRupees + event.statementPrizes.runnerUpRupees;
export const eligibilityLabel = `Open to current engineering college students and engineering graduates from ${String(event.eligibility.earliestGraduationYear)} or later.`;
