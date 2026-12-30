import "server-only";
import { z } from "zod";
import { emailSender } from "@/config/event";
import { buildConfirmationEmail, type ConfirmationDetails } from "@/lib/email/confirmation";
import { retryOnThrottle } from "@/lib/payments/retry";

const ENDPOINT = "https://api.resend.com/emails";
const TIMEOUT_MS = 8_000;

const envSchema = z.object({
  RESEND_API_KEY: z.string().startsWith("re_"),
  /** The club's inbox. Kept out of the public repository, where address harvesters look. */
  EMAIL_REPLY_TO: z.email(),
});

/** `status` 0 means Resend never answered (network error or timeout). */
class ResendError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(`Resend failed: HTTP ${String(status)} ${code}`);
    this.name = "ResendError";
  }
}

/** Worth another try: no answer, throttled, Resend down, or an identical request still running. */
function isTemporary(e: unknown): boolean {
  if (!(e instanceof ResendError)) return false;
  if (e.code === "daily_quota_exceeded" || e.code === "monthly_quota_exceeded") return false;
  return (
    e.status === 0 ||
    e.status === 429 ||
    e.status >= 500 ||
    e.code === "concurrent_idempotent_requests"
  );
}

async function post(apiKey: string, idempotencyKey: string, body: string): Promise<void> {
  let res: Response;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
  } catch {
    throw new ResendError(0, "no_response");
  }
  if (res.ok) return;
  // Resend's short error name only; its message can quote the recipient's address.
  const name = await res
    .json()
    .then((b: unknown) => z.object({ name: z.string() }).safeParse(b).data?.name)
    .catch(() => undefined);
  throw new ResendError(res.status, name?.slice(0, 60) ?? "unknown");
}

/**
 * Emails the team leader once the fee is confirmed. Never throws: a failed email must not undo a
 * paid registration, and the on-screen reference is still the proof.
 *
 * The browser's check and Razorpay's webhook both call this. The idempotency key (one per team)
 * makes Resend drop the second one, so the webhook works as a second try if the first failed.
 */
export async function sendConfirmationEmail(
  to: string,
  details: ConfirmationDetails,
  wait?: (ms: number) => Promise<void>,
): Promise<void> {
  const env = envSchema.safeParse(process.env);
  if (!env.success) {
    console.error("[email] confirmation not sent: email is not configured", {
      reference: details.reference,
    });
    return;
  }
  try {
    const body = JSON.stringify({
      from: emailSender,
      to: [to],
      reply_to: env.data.EMAIL_REPLY_TO,
      ...buildConfirmationEmail(details),
    });
    const key = `registration-confirmed/${details.reference}`;
    await retryOnThrottle(() => post(env.data.RESEND_API_KEY, key, body), {
      isThrottle: isTemporary,
      ...(wait ? { wait } : {}),
    });
  } catch (e) {
    console.error("[email] confirmation not sent", {
      reference: details.reference,
      error: e instanceof ResendError ? e.message : "unexpected error",
    });
  }
}
