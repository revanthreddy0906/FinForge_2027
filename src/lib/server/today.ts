import "server-only";
import { cacheLife } from "next/cache";
import { indiaDate } from "../countdown";

/** Today's date in India, re-evaluated hourly so the page moves on without a redeploy. */
// eslint-disable-next-line @typescript-eslint/require-await -- "use cache" functions must be async
export async function todayInIndia(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return indiaDate(Date.now());
}
