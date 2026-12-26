import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => {
    window.clearInterval(id);
  };
}

/** Whole seconds, so React only re-renders when the display changes. */
const currentSecond = () => Math.floor(Date.now() / 1000);
/** The server doesn't know the visitor's clock. */
const noSecond = () => null;

/** The visitor's clock in whole seconds since the epoch, ticking; null in the server HTML. */
export function useSecond(): number | null {
  return useSyncExternalStore(subscribe, currentSecond, noSecond);
}
