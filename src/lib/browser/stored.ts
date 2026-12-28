/**
 * Small, safe localStorage access. Private mode or blocked storage reads as "nothing saved", and a
 * failed save is ignored: the games still work, they just forget.
 */
export function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStored(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Nothing to do: see above.
  }
}
