"use client";

import { useState } from "react";

// The club's official address, stored reversed and split so it never appears in the
// HTML or as one string in the bundle. A contact form (rate limited + Turnstile)
// replaces this as the main channel in a later step.
const parts = ["moc.liamg", "72.yrdnuofnif.tibc"] as const;
const reveal = () =>
  `${parts[1].split("").reverse().join("")}@${parts[0].split("").reverse().join("")}`;

/** Footer link that shows the club's email only after a click, so scrapers don't get it. */
export function ContactEmail({ className }: { className: string }) {
  const [email, setEmail] = useState<string | null>(null);
  if (email) {
    return (
      <a href={`mailto:${email}`} className={`${className} wrap-anywhere`}>
        {email}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={`${className} cursor-pointer text-left`}
      onClick={() => {
        setEmail(reveal());
      }}
    >
      Show club email
    </button>
  );
}
