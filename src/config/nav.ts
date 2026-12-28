interface NavLink {
  href: string;
  label: string;
  /** Set to false for separate pages, so the footer link does not load them on every home visit. */
  prefetch?: false;
}

/**
 * Header and footer links: the home page sections, then any separate pages. Rooted at "/" so they
 * work from any page.
 *
 * The team page is offline until the team is announced. To bring it back: rename src/app/_team to
 * src/app/team, add { href: "/team", label: "Team", prefetch: false } here, and follow the note in
 * e2e/team.spec.ts.
 */
export const navLinks: readonly NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#theme", label: "Theme" },
  { href: "/#timeline", label: "Timeline" },
  { href: "/#prizes", label: "Prizes" },
  { href: "/#faq", label: "FAQ" },
  { href: "/vault", label: "Crack the vault", prefetch: false },
];
