import { vaultCheckSchema, type VaultCheckInput } from "./schema";

/** What the vault answers after a case is handed in. */
export type VaultCheckResult =
  | { status: "cracked"; digit: number; debrief: string }
  | { status: "not-yet"; caught: number; scams: number; blocked: number }
  | { status: "error"; message: string };

export interface VaultCheckDeps {
  allowRequest: () => Promise<boolean>;
  /** Compares with the answer key in the database. Null when it can't be reached. */
  checkCase: (
    input: VaultCheckInput,
  ) => Promise<Exclude<VaultCheckResult, { status: "error" }> | "locked" | null>;
}

export const vaultCopy = {
  invalid: "This case couldn't be read. Refresh the page and try again.",
  limited:
    "Too many tries from this network. Wait a minute, then check again. Your flags are still here.",
  locked: "This case isn't open yet. Refresh the page to see which ones are.",
  unavailable: "The vault didn't answer. Your flags are still here, so check again in a minute.",
} as const;

const error = (message: string): VaultCheckResult => ({ status: "error", message });

/** Validates, applies the rate limit, then checks once. Never throws. */
export async function checkVaultCase(
  raw: unknown,
  deps: VaultCheckDeps,
): Promise<VaultCheckResult> {
  try {
    const parsed = vaultCheckSchema.safeParse(raw);
    if (!parsed.success) return error(vaultCopy.invalid);
    if (!(await deps.allowRequest())) return error(vaultCopy.limited);
    const answer = await deps.checkCase(parsed.data);
    if (answer === "locked") return error(vaultCopy.locked);
    return answer ?? error(vaultCopy.unavailable);
  } catch {
    return error(vaultCopy.unavailable);
  }
}

const plural = (n: number, one: string, many: string) => `${String(n)} ${n === 1 ? one : many}`;

/** Feedback on a wrong answer: how close it was, never which payments. */
export function notYetMessage(caught: number, scams: number, blocked: number): string {
  const found = `You found ${String(caught)} of ${String(scams)} scam payments`;
  if (blocked === 0) return `${found}. The rest are still in there.`;
  return `${found} and blocked ${plural(blocked, "genuine one", "genuine ones")}. Look again.`;
}
