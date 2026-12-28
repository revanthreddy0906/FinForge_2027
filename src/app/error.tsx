"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-lg px-gutter py-section md:items-center md:text-center">
      <h1 className="font-display text-heading-1 text-text-display">
        This page could not be loaded
      </h1>
      <p className="max-w-[32rem] text-body-lg text-text-secondary">
        An error occurred while loading the page. Please try again, or return in a few minutes.
      </p>
      <Button variant="primary" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
