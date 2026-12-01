import "server-only";
import { headers } from "next/headers";
import { DEPLOY_HOST } from "@/lib/deploy-target";

/**
 * Caller IP as reported by the hosting proxy. Only the header the current host sets itself is
 * trusted: Netlify puts the real address in x-nf-client-connection-ip (a client can prepend its
 * own values to x-forwarded-for there), while Vercel overwrites x-forwarded-for / x-real-ip.
 */
export async function clientIp(): Promise<string> {
  const h = await headers();
  const candidates =
    DEPLOY_HOST === "netlify"
      ? [h.get("x-nf-client-connection-ip")]
      : [h.get("x-forwarded-for")?.split(",")[0], h.get("x-real-ip")];
  return candidates.map((c) => c?.trim()).find((c) => c) ?? "unknown";
}
