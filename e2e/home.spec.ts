import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const digits = async (page: Page) =>
  Object.fromEntries(
    await page
      .getByRole("timer")
      .locator("[data-unit]")
      .evaluateAll((els) => els.map((el) => [el.getAttribute("data-unit"), el.textContent])),
  ) as Record<string, string>;

const stage = (page: Page, title: string) =>
  page.locator("details.stage").filter({ has: page.getByRole("heading", { name: title }) });

test.describe("live counter", () => {
  test("ticks down to midnight in India on 20 March", async ({ page }) => {
    await page.clock.install({ time: new Date("2026-12-26T12:00:00+05:30") });
    await page.goto("/");
    const timer = page.getByRole("timer", { name: "Time until 20 March 2027" });
    await expect(timer.locator("[data-unit=days]")).toHaveText("83");
    await page.clock.pauseAt(new Date("2026-12-26T12:01:00+05:30"));
    await expect
      .poll(() => digits(page))
      .toEqual({ days: "83", hours: "11", minutes: "59", seconds: "00" });
    await page.clock.runFor(1000);
    await expect
      .poll(() => digits(page))
      .toEqual({ days: "83", hours: "11", minutes: "58", seconds: "59" });
    await expect(timer.getByText("83 days and 11 hours")).toBeAttached();
  });

  test("switches to Happening now at zero, then goes away", async ({ page }) => {
    await page.clock.install({ time: new Date("2027-03-19T23:59:50+05:30") });
    await page.goto("/");
    await expect(page.getByRole("timer")).toBeVisible();
    await page.clock.runFor(11_000);
    await expect(page.getByText("Happening now")).toBeVisible();
    await expect(page.getByRole("timer")).toHaveCount(0);
    await page.clock.setFixedTime(new Date("2027-03-22T00:00:01+05:30"));
    await page.clock.runFor(1000);
    await expect(page.getByText("Happening now")).toHaveCount(0);
  });
});

test.describe("timeline", () => {
  test("opens one stage at a time by pointer and keyboard", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("details.stage")).toHaveCount(8);
    await expect(stage(page, "Panel")).toHaveAttribute("open");

    await stage(page, "Submit").locator("summary").click();
    await expect(page.getByText("Hand in your project by 7 AM sharp.")).toBeVisible();
    await expect(stage(page, "Panel")).not.toHaveAttribute("open");

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(stage(page, "Pitch").locator("summary")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(stage(page, "Pitch")).toHaveAttribute("open");
    await expect(stage(page, "Submit")).not.toHaveAttribute("open");
  });

  test("marks every unconfirmed date and time", async ({ page }) => {
    await page.goto("/");
    const timeline = page.locator("#timeline");
    await expect(timeline.getByText("Date TBA")).toHaveCount(2);
    await expect(timeline.getByText("Time TBA")).toHaveCount(7);
    await expect(stage(page, "Submit").getByText("7 AM", { exact: true })).toBeVisible();
  });
});

test("home page has no console errors, layout shift, overflow or accessibility issues", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    const w = window as unknown as { cls: number };
    w.cls = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as unknown as { value: number }[]) w.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/");
  await expect(page.getByRole("timer").locator("[data-unit=days]")).not.toBeEmpty();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => (window as unknown as { cls: number }).cls)).toBeLessThan(0.1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBe(0);

  await page.locator("#timeline").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const axe = await new AxeBuilder({ page }).include("#timeline").include("[role=timer]").analyze();
  expect(axe.violations).toEqual([]);
  expect(errors).toEqual([]);
});
