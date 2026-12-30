import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendConfirmationEmail } from "./confirmation-email";

const details = { reference: "FF27-0007", teamName: "Ledger Hawks", amountPaise: 349500 };
const noWait = () => Promise.resolve();
const send = () => sendConfirmationEmail("asha@example.com", details, noWait);
const failure = (status: number, name: string) =>
  Response.json({ name, message: "asha@example.com" }, { status });

const fetchMock = vi.fn<typeof fetch>();
const errorLog = vi.fn();

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "re_test_key");
  vi.stubEnv("EMAIL_REPLY_TO", "club@example.com");
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(errorLog);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
  errorLog.mockReset();
});

describe("sendConfirmationEmail", () => {
  it("sends to the leader with a key that is unique to the team", async () => {
    fetchMock.mockResolvedValue(Response.json({ id: "1" }));
    await send();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("https://api.resend.com/emails");
    expect(new Headers(init?.headers).get("Idempotency-Key")).toBe(
      "registration-confirmed/FF27-0007",
    );
    expect(JSON.parse(init?.body as string)).toMatchObject({
      from: "FinForge 2027 <registrations@finforge.co.in>",
      to: ["asha@example.com"],
      reply_to: "club@example.com",
    });
    expect(errorLog).not.toHaveBeenCalled();
  });

  it("sends nothing when email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    await send();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(errorLog).toHaveBeenCalledTimes(1);
  });

  it("tries again after a network error, a throttle and an outage", async () => {
    fetchMock
      .mockRejectedValueOnce(new Error("network"))
      .mockResolvedValueOnce(failure(429, "rate_limit_exceeded"))
      .mockResolvedValueOnce(failure(503, "service_unavailable"))
      .mockResolvedValueOnce(Response.json({ id: "1" }));
    await send();
    expect(fetchMock).toHaveBeenCalledTimes(4);
    expect(errorLog).not.toHaveBeenCalled();
  });

  it.each([
    [429, "daily_quota_exceeded"],
    [403, "validation_error"],
  ])("gives up at once on %i %s, without throwing or logging the address", async (status, name) => {
    fetchMock.mockResolvedValue(failure(status, name));
    await send();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(errorLog.mock.calls)).toContain(name);
    expect(JSON.stringify(errorLog.mock.calls)).not.toContain("asha@example.com");
  });
});
