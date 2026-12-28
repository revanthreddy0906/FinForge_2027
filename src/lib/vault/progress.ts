export const PROGRESS_KEY = "finforge:vault";

export interface VaultProgress {
  /** Games solved, in order. */
  won: number;
  /** True once the player has opened the door. */
  open: boolean;
}

export const freshProgress: VaultProgress = { won: 0, open: false };

/** Reads what the browser saved ("0" to the number of games, or "open"). Anything else starts over. */
export function parseProgress(saved: string | null, games: number): VaultProgress {
  if (saved === "open") return { won: games, open: true };
  const won = saved !== null && /^\d$/.test(saved) ? Number(saved) : 0;
  return won <= games ? { won, open: false } : freshProgress;
}

export function serializeProgress({ won, open }: VaultProgress): string {
  return open ? "open" : String(won);
}
