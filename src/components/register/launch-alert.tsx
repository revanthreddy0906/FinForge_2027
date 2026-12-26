import { event } from "@/config/event";

/**
 * "Tell me when it opens". TODO: shown but switched off until the club confirms it may collect
 * emails and who looks after the list (event.launchAlerts). The field is disabled and has no form,
 * so nothing can be typed or sent. Saving addresses still has to be built: rate limit, Turnstile and
 * a table with RLS, like registration.
 */
export function LaunchAlert() {
  if (event.launchAlerts) return null;
  return (
    <div className="mt-xl flex w-full max-w-[30rem] flex-col gap-sm rounded-md border border-dashed border-border-strong bg-bg-deep p-lg text-left">
      <label htmlFor="launch-alert-email" className="font-display text-heading-4 text-text-display">
        Tell me when registration opens
      </label>
      <input
        id="launch-alert-email"
        type="email"
        disabled
        placeholder="you@college.edu"
        aria-describedby="launch-alert-note"
        className="min-h-12 w-full rounded-xs border border-border-default bg-bg-surface px-md text-body placeholder:text-text-muted"
      />
      <p id="launch-alert-note" className="text-body-sm text-text-secondary">
        Email alerts aren&apos;t on yet. Until they are, the date goes up on Instagram first.
      </p>
    </div>
  );
}
