import { z } from "zod";
import { collegeName } from "@/config/colleges";
import { openCaseNumbers } from "@/config/vault";

// See src/lib/registration/schema.ts: the CSP forbids eval, so Zod's JIT stays off.
z.config({ jitless: true });

const MAX_PAYMENTS = 30;

/** What the browser sends to check a case. The database checks it again. */
export const vaultCheckSchema = z.strictObject({
  /** Random id made in the browser. It links one player's solves and says nothing about them. */
  player: z.uuid(),
  caseNo: z.int().refine((n) => openCaseNumbers.has(n)),
  flagged: z
    .array(z.int().min(1).max(MAX_PAYMENTS))
    .max(MAX_PAYMENTS)
    .refine((ids) => new Set(ids).size === ids.length),
  college: z
    .string()
    .max(40)
    .refine((id) => collegeName(id) !== undefined)
    .nullable(),
});

export type VaultCheckInput = z.infer<typeof vaultCheckSchema>;
