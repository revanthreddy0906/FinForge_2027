interface NavLink {
  href: string;
  label: string;
  /** Set to false for separate pages, so the footer link does not load them on every home visit. */
  prefetch?: false;
}

/**
 * Header and footer links: the home page sections, then the separate pages. Rooted at "/" so they
 * work from any page.
 */
export const navLinks: readonly NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#theme", label: "Theme" },
  { href: "/#timeline", label: "Timeline" },
  { href: "/#prizes", label: "Prizes" },
  { href: "/#sponsors", label: "Sponsors" },
  { href: "/#faq", label: "FAQ" },
  { href: "/vault", label: "Crack the vault", prefetch: false },
  { href: "/team", label: "Team", prefetch: false },
];
