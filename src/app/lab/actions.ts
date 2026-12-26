"use server";

import { updateTag } from "next/cache";
import { clientIp } from "@/lib/server/client-ip";
import { allowRequest } from "@/lib/server/rate-limit";
import { BOARD_TAG, checkCase } from "@/lib/server/vault";
import { checkVaultCase, type VaultCheckResult } from "@/lib/vault/check";

/** Checks per minute from one IP. A whole campus can share one address, so this only stops floods. */
const NETWORK_LIMIT_PER_MINUTE = 60;

/** Server action behind "Check my flags". `raw` comes from the browser, so it is validated. */
export async function checkVaultCaseAction(raw: unknown): Promise<VaultCheckResult> {
  const result = await checkVaultCase(raw, {
    allowRequest: async () =>
      allowRequest("vault-check", await clientIp(), NETWORK_LIMIT_PER_MINUTE),
    checkCase,
  });
  // The solver sees their college move at once; everyone else within a minute.
  if (result.status === "cracked") updateTag(BOARD_TAG);
  return result;
}
