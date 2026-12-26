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

/** A period with a first and last day (YYYY-MM-DD). Null days are unknown and show "Date TBA". */
export interface DateWindow {
  readonly from: string | null;
  readonly to: string | null;
}

export type HackathonPhase = "build" | "pitch" | "awards";

export interface HackathonStage {
  readonly title: string;
  readonly description: string;
  readonly phase: HackathonPhase;
  /** The day it falls on (YYYY-MM-DD). */
  readonly day: string;
  /** Start time with the IST offset once confirmed, otherwise null and the page shows "Time TBA". */
  readonly startsAt: string | null;
  /**
   * "moment": a single point such as a deadline, done as soon as it arrives.
   * "break": a meal or pause inside a longer stage, which carries on around it. Needs `endsAt`.
   */
  readonly kind?: "moment" | "break";
  /** When a break ends, with the IST offset. */
  readonly endsAt?: string;
}

/**
 * When the hackathon timer starts, with the IST offset, e.g. "2027-03-20T09:00:00+05:30". Setting
 * it switches the home page counter to the real start and lets the timeline run live on the day.
 * TODO: confirm the start time.
 */
const hackathonStartsAt = null as string | null;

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

  /**
   * What an open sponsor slot shows. The first three restate what the page already says about the
   * event. TODO: confirm every offer with whoever runs sponsorship before this goes live, above all
   * internships, which nobody has promised yet.
   */
  partnerSlots: [
    { title: "Prizes and credits", body: "Put your API credits or prizes in builders' hands." },
    { title: "Mentors and judges", body: "Send people from your team to guide and judge." },
    { title: "Talks", body: "Speak to student engineers from 50 colleges." },
    { title: "Internships", body: "List your openings here for every team to see." },
  ],

  /**
   * "Tell me when registration opens" on /register. TODO: stays off until the club confirms it may
   * collect emails and who looks after the list. While off, the box is shown but can't be used.
   */
  launchAlerts: false as boolean,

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

  /** Shown in the timeline until the event begins. TODO: every date below is to be announced. */
  registrationDates: { from: null, to: null } as DateWindow,
  earlyBirdDates: { from: null, to: null } as DateWindow,

  hackathonStartsAt,

  /**
   * The hackathon in order, from the final conference brochure (pages 8 and 9). The timeline
   * switches to it when 20 March begins, and marks stages done or happening now from these times alone.
   * TODO: confirm every null time. The brochure gives only the 7 AM deadline.
   * TODO: add meals (lunch, dinner) and anything else in the running order, once confirmed.
   */
  hackathonStages: [
    {
      title: "Event starts",
      description: "Arrive with your whole team, ready to go.",
      phase: "build",
      day: "2027-03-20",
      startsAt: null,
      kind: "moment",
    },
    {
      title: "Panel",
      description:
        "There's no screening round. Your team is placed at random in one of four panels.",
      phase: "build",
      day: "2027-03-20",
      startsAt: null,
      kind: "moment",
    },
    {
      title: "Timer starts",
      description: "Your clock starts the moment your team gets its problem statement.",
      phase: "build",
      day: "2027-03-20",
      startsAt: hackathonStartsAt,
      kind: "moment",
    },
    {
      title: "Build",
      description: "Design, code and test your solution through the day and night.",
      phase: "build",
      day: "2027-03-20",
      startsAt: hackathonStartsAt,
    },
    {
      title: "Submit",
      description: "Hand in your project by 7 AM sharp.",
      phase: "build",
      day: "2027-03-21",
      startsAt: "2027-03-21T07:00:00+05:30",
      kind: "moment",
    },
    {
      title: "Judges join",
      description: "The expert judges for your panel arrive to see what you've built.",
      phase: "pitch",
      day: "2027-03-21",
      startsAt: null,
    },
    {
      title: "Pitch",
      description: "You get 5 minutes to present, then 5 minutes of questions from the judges.",
      phase: "pitch",
      day: "2027-03-21",
      startsAt: null,
    },
    {
      title: "Awards",
      description: "Four winning teams take ₹50,000 each, and four runners-up take ₹25,000 each.",
      phase: "awards",
      day: "2027-03-21",
      startsAt: null,
    },
    {
      title: "Networking",
      description: "Meet people from the industry and talk about what you made.",
      phase: "awards",
      day: "2027-03-21",
      startsAt: null,
    },
  ] satisfies readonly HackathonStage[],
} as const;

export const venueLabel = `${event.venue.name}, ${event.venue.city}`;
export const teamSizeLabel = `${String(event.team.size)} members`;
/** Prize money for one problem statement, in rupees. */
export const prizePerStatement =
  event.statementPrizes.winnerRupees + event.statementPrizes.runnerUpRupees;
export const eligibilityLabel = `Open to current engineering college students and engineering graduates from ${String(event.eligibility.earliestGraduationYear)} or later.`;
