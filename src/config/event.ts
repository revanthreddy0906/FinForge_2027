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

export interface Venue {
  readonly name: string;
  /** Full postal address, for the FAQ. */
  readonly address: string;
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

/** The site's one public address. Canonical links, share previews and the sitemap use it. */
export const siteUrl = "https://finforge.co.in";

/** Who confirmation emails come from. The domain must be verified in Resend. */
export const emailSender = "FinForge 2027 <registrations@finforge.co.in>";

/**
 * Older addresses that forward to `siteUrl` (next.config.ts). finforge2027.vercel.app is printed
 * in the brochure's QR code, so keep it here for good.
 */
export const retiredHosts = ["finforge2027.vercel.app", "finforge-2027.vercel.app"] as const;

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

  city: "Hyderabad",
  /**
   * Null until the venue is announced: the site then names only the city. Setting it puts the venue
   * back everywhere in the text. The share images (src/app/opengraph-image.jpg and
   * twitter-image.jpg, plus their .alt.txt files) are pictures, so update those by hand.
   * This repository is public, so don't note the venue here before the announcement.
   */
  venue: null as Venue | null,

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
      description: "Please arrive with your full team, ready to begin.",
      phase: "build",
      day: "2027-03-20",
      startsAt: null,
      kind: "moment",
    },
    {
      title: "Panel allocation",
      description:
        "There is no screening round. Each team is assigned at random to one of four panels.",
      phase: "build",
      day: "2027-03-20",
      startsAt: null,
      kind: "moment",
    },
    {
      title: "Timer starts",
      description: "Each team's time starts when it receives its problem statement.",
      phase: "build",
      day: "2027-03-20",
      startsAt: hackathonStartsAt,
      kind: "moment",
    },
    {
      title: "Build",
      description: "Teams design, develop and test their solutions through the day and night.",
      phase: "build",
      day: "2027-03-20",
      startsAt: hackathonStartsAt,
    },
    {
      title: "Submit",
      description: "Projects must be submitted by 7 AM.",
      phase: "build",
      day: "2027-03-21",
      startsAt: "2027-03-21T07:00:00+05:30",
      kind: "moment",
    },
    {
      title: "Judges join",
      description: "The expert judges for each panel arrive to review the projects.",
      phase: "pitch",
      day: "2027-03-21",
      startsAt: null,
    },
    {
      title: "Pitch",
      description:
        "Each team has 5 minutes to present, followed by 5 minutes of questions from the judges.",
      phase: "pitch",
      day: "2027-03-21",
      startsAt: null,
    },
    {
      title: "Awards",
      description:
        "Four winning teams receive ₹50,000 each, and four runners-up receive ₹25,000 each.",
      phase: "awards",
      day: "2027-03-21",
      startsAt: null,
    },
    {
      title: "Networking",
      description: "Participants meet industry professionals and discuss their projects.",
      phase: "awards",
      day: "2027-03-21",
      startsAt: null,
    },
  ] satisfies readonly HackathonStage[],
} as const;

/** "Hyderabad", or "Venue, Hyderabad" once the venue is announced. */
export function placeLabel(venue: Venue | null): string {
  return venue === null ? event.city : `${venue.name}, ${event.city}`;
}
/** The same place inside a sentence: "in Hyderabad" or "at Venue, Hyderabad". */
export function placePhrase(venue: Venue | null): string {
  return `${venue === null ? "in" : "at"} ${placeLabel(venue)}`;
}
export const eventPlace = placeLabel(event.venue);
export const eventAtPlace = placePhrase(event.venue);
export const teamSizeLabel = `${String(event.team.size)} members`;
/** Prize money for one problem statement, in rupees. */
export const prizePerStatement =
  event.statementPrizes.winnerRupees + event.statementPrizes.runnerUpRupees;
export const eligibilityLabel = `Open to current engineering college students and engineering graduates from ${String(event.eligibility.earliestGraduationYear)} or later.`;
