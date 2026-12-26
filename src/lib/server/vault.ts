import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { VaultCheckDeps } from "@/lib/vault/check";
import { supabaseAdmin } from "./supabase-admin";

export const BOARD_TAG = "vault-board";

export interface BoardRow {
  collegeId: string;
  solved: number;
  investigators: number;
}

/**
 * The college board, from a cache shared by all server instances, so a crowd on the page doesn't
 * reach the database. Throws when it can't be read (nothing is cached then).
 */
export async function vaultBoard(): Promise<BoardRow[]> {
  "use cache: remote";
  cacheTag(BOARD_TAG);
  cacheLife({ stale: 60, revalidate: 60, expire: 600 });
  const { data, error } = await supabaseAdmin().rpc("vault_board");
  if (error) {
    console.error("[vault] board read failed", { code: error.code });
    throw new Error("vault board unavailable");
  }
  return data.map((r) => ({
    collegeId: r.college_id,
    solved: r.solved,
    investigators: r.investigators,
  }));
}

/** Calls public.check_vault_case. Unknown failures become null. */
export const checkCase: VaultCheckDeps["checkCase"] = async (input) => {
  const { data, error } = await supabaseAdmin().rpc("check_vault_case", {
    p_player: input.player,
    p_case: input.caseNo,
    p_flagged: input.flagged,
    // The function takes null for "no college"; the generated type doesn't know that.
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion -- see above
    p_college: input.college!,
  });
  if (error) {
    if (error.code === "P0001" && error.message === "case_locked") return "locked";
    console.error("[vault] check failed", { code: error.code });
    return null;
  }
  const row = data[0];
  if (!row) return null;
  return row.cracked
    ? { status: "cracked", digit: row.digit, debrief: row.debrief }
    : { status: "not-yet", caught: row.caught, scams: row.scams, blocked: row.blocked };
};
