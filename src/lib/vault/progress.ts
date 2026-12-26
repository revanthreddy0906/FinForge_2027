import { collegeName } from "@/config/colleges";

/** Kept on the visitor's device: which digits they've won, their college and a random player id. */
export interface VaultProgress {
  player: string;
  college: string | null;
  /** Case number to digit. */
  digits: Readonly<Record<number, number>>;
}

export const PROGRESS_KEY = "finforge-vault";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Reads saved progress, dropping anything that isn't exactly what we wrote. */
export function parseProgress(raw: string | null): VaultProgress | null {
  if (raw === null) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null) return null;
  const { player, college, digits } = value as Record<string, unknown>;
  if (typeof player !== "string" || !UUID.test(player)) return null;
  const clean = Object.entries(typeof digits === "object" && digits !== null ? digits : {}).filter(
    ([no, d]) =>
      /^[1-9]$/.test(no) && typeof d === "number" && Number.isInteger(d) && d >= 0 && d <= 9,
  );
  return {
    player,
    college: typeof college === "string" && collegeName(college) ? college : null,
    digits: Object.fromEntries(clean),
  };
}
