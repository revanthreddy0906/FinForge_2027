"use client";

import { useState, type RefObject } from "react";
import { event } from "@/config/event";
import { track } from "@/lib/analytics/track";
import { Button, ButtonLink } from "../ui/button";

interface VaultOpenedProps {
  titleRef: RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
}

/** The end of the game: what it was about, and a way to pass it on. */
export function VaultOpened({ titleRef, onRestart }: VaultOpenedProps) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = `${window.location.origin}/vault`;
    const text = `I opened the ${event.name} vault by completing four fraud detection challenges. Can you?`;
    try {
      // Phones get their share sheet; everything else gets the link on the clipboard.
      if ("share" in navigator) {
        await navigator.share({ text, url });
      } else {
        await window.navigator.clipboard.writeText(`${text} ${url}`);
        setStatus("Link copied. You can now share it.");
      }
      track("vault_shared");
    } catch (error) {
      // Closing the share sheet isn't a problem to report.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus(`Sharing is not available here. The link is ${url}`);
    }
  }

  return (
    <section aria-labelledby="opened-title" className="flex flex-col gap-lg self-center">
      <h2
        id="opened-title"
        ref={titleRef}
        tabIndex={-1}
        className="font-display text-display-lg text-balance text-text-display outline-none"
      >
        The vault is open.
      </h2>
      <p className="max-w-[36rem] text-body-lg text-text-secondary">
        You have completed all four fraud detection challenges. On {event.dateLabel}, teams at{" "}
        {event.name} will build systems that detect fraud at scale.
      </p>
      <div className="flex flex-col gap-sm sm:flex-row sm:flex-wrap">
        {event.registration !== "closed" && (
          <ButtonLink href={event.registrationPath}>Register your team</ButtonLink>
        )}
        <Button variant="secondary" onClick={() => void share()}>
          Share the challenge
        </Button>
        <Button variant="ghost" onClick={onRestart}>
          Start again
        </Button>
      </div>
      <p role="status" className="min-h-[1.625rem] text-body text-text-primary">
        {status}
      </p>
    </section>
  );
}
