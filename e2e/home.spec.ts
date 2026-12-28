import AxeBuilder from "@axe-core/playwright";
import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const digits = async (page: Page) =>
  Object.fromEntries(
    await page
      .getByRole("timer")
      .locator("[data-unit]")
      .evaluateAll((els) =>
        els.map((el) => [el.getAttribute("data-unit"), el.getAttribute("data-value")]),
      ),
  ) as Record<string, string>;

const stage = (page: Page, title: string) =>
  page.locator("details.stage").filter({ has: page.getByRole("heading", { name: title }) });

test.describe("live counter", () => {
  test("ticks down to midnight in India on 20 March", async ({ page }) => {
    await page.clock.install({ time: new Date("2026-12-26T12:00:00+05:30") });
    await page.goto("/");
    const timer = page.getByRole("timer", { name: "Time until 20 March 2027" });
    await expect(timer.locator("[data-unit=days]")).toHaveAttribute("data-value", "83");
    await page.clock.runFor(3000);
    await page.clock.pauseAt(new Date("2026-12-26T12:01:00+05:30"));
    await expect
      .poll(() => digits(page))
      .toEqual({ days: "83", hours: "11", minutes: "59", seconds: "0" });
    await page.clock.runFor(1000);
    await expect
      .poll(() => digits(page))
      .toEqual({ days: "83", hours: "11", minutes: "58", seconds: "59" });
    await expect(timer.getByText("83 days and 11 hours")).toBeAttached();
  });

  test("runs to the next confirmed time during the event, then goes away", async ({ page }) => {
    await page.clock.install({ time: new Date("2027-03-19T23:59:50+05:30") });
    await page.goto("/");
    const hero = page.getByRole("region", { name: /FinForge/ }).first();
    await expect(hero.getByRole("timer", { name: "Time until 20 March 2027" })).toBeVisible();
    await page.clock.runFor(11_000);
    await expect(hero.getByText("Happening now")).toBeVisible();
    await expect(hero.getByRole("timer", { name: "Time until Submit at 7 AM" })).toBeVisible();

    await page.clock.setFixedTime(new Date("2027-03-21T07:00:00+05:30"));
    await page.clock.runFor(1000);
    await expect(hero.getByRole("timer")).toHaveCount(0);
    await expect(hero.getByText("Happening now")).toBeVisible();

    await page.clock.setFixedTime(new Date("2027-03-22T00:00:01+05:30"));
    await page.clock.runFor(1000);
    await expect(hero.getByText("Happening now")).toHaveCount(0);
  });

  test("shows the time at once, without rolling, when motion is reduced", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install({ time: new Date("2026-12-26T12:00:00+05:30") });
    await page.goto("/");
    const strip = page.locator(".reel-strip").first();
    await expect(strip).toBeAttached();
    expect(await strip.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
    await expect(page.locator(".lock-pulse")).toBeHidden();
  });
});

test.describe("timeline before the event", () => {
  test("shows only registration and early bird dates", async ({ page }) => {
    await page.clock.install({ time: new Date("2027-03-19T12:00:00+05:30") });
    await page.goto("/");
    const timeline = page.locator("#timeline");
    await expect(timeline.getByRole("heading", { level: 2 })).toHaveText("Registration dates");
    await expect(timeline.getByRole("heading", { level: 3 })).toHaveText([
      "Registration",
      "Early bird",
    ]);
    await expect(timeline.getByText("Date TBA")).toHaveCount(4);
    await expect(page.locator("details.stage")).toHaveCount(0);
  });

  test("switches to the event schedule as 20 March begins in India", async ({ page }) => {
    await page.clock.install({ time: new Date("2027-03-19T23:59:55+05:30") });
    await page.goto("/");
    const title = page.locator("#timeline-title");
    await expect(title).toHaveText("Registration dates");
    await page.clock.runFor(6000);
    await expect(title).toHaveText("The event schedule");
    await expect(page.locator("#timeline").getByText("Early bird")).toHaveCount(0);
  });
});

test.describe("timeline on 20 and 21 March", () => {
  test("opens one stage at a time by pointer and keyboard", async ({ page }) => {
    await page.clock.install({ time: new Date("2027-03-20T08:00:00+05:30") });
    await page.goto("/");
    await expect(page.locator("details.stage")).toHaveCount(9);
    await expect(stage(page, "Event starts")).toHaveAttribute("open");

    await stage(page, "Submit").locator("summary").click();
    await expect(page.getByText("Projects must be submitted by 7 AM.")).toBeVisible();
    await expect(stage(page, "Event starts")).not.toHaveAttribute("open");

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(stage(page, "Pitch").locator("summary")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(stage(page, "Pitch")).toHaveAttribute("open");
    await expect(stage(page, "Submit")).not.toHaveAttribute("open");
  });

  test("ticks stages off from confirmed times only", async ({ page }) => {
    await page.clock.install({ time: new Date("2027-03-20T12:00:00+05:30") });
    await page.goto("/");
    const timeline = page.locator("#timeline");
    const done = timeline.locator("details[data-status=past]");
    await expect(timeline.getByText("Next: Submit at 7 AM")).toBeVisible();
    // No start time is confirmed, so nothing is claimed yet.
    await expect(timeline.getByText("Time TBA")).toHaveCount(8);
    await expect(done).toHaveCount(0);
    await expect(timeline.locator("details[data-status=now]")).toHaveCount(0);

    await page.clock.setFixedTime(new Date("2027-03-21T07:00:00+05:30"));
    await page.clock.runFor(1000);
    await expect(done).toHaveCount(5);
    await expect(stage(page, "Submit")).toHaveAttribute("data-status", "past");
    await expect(stage(page, "Pitch")).toHaveAttribute("data-status", "upcoming");
    // The next stage to come is the one left open.
    await expect(stage(page, "Judges join")).toHaveAttribute("open");
    await expect(timeline.locator("details[data-status=now]")).toHaveCount(0);
  });

  test("is accessible and fits the screen", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install({ time: new Date("2027-03-21T07:30:00+05:30") });
    await page.goto("/");
    await page.locator("#timeline").scrollIntoViewIfNeeded();
    await expect(page.locator("details.stage").first()).toBeVisible();
    await page.clock.runFor(1000);
    await page.waitForTimeout(600);
    const axe = await new AxeBuilder({ page }).include("#timeline").analyze();
    expect(axe.violations).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0);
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
  await expect(page.getByRole("timer").locator("[data-unit=days]")).toHaveAttribute("data-value");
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

test("the footer shows the club email only after a click, and it fits", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.locator('a[href^="mailto:"]')).toHaveCount(0);
  await footer.getByRole("button", { name: "Show club email" }).click();
  await expect(footer.locator('a[href^="mailto:"]')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBe(0);
});

test("text lines up with the boxes and header around it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const box = async (locator: Locator) => {
    const found = await locator.boundingBox();
    if (!found) throw new Error("not visible");
    return found;
  };
  const about = page.locator("#about");
  const intro = await box(about.getByText("the flagship event of"));
  const platform = await box(about.getByText("FinForge is more than a hackathon."));
  const judging = page.locator("#theme");
  const criteria = await box(judging.getByRole("listitem").filter({ hasText: "Responsible AI" }));
  const assessed = await box(judging.getByText("Each team will be assessed"));
  const panels = await box(judging.getByText("To ensure a fair, rigorous"));
  const logo = await box(page.getByRole("navigation", { name: "Main" }).getByRole("link").first());
  const near = (a: number, b: number) => {
    expect(Math.abs(a - b)).toBeLessThanOrEqual(2);
  };

  near(logo.x, intro.x);
  near(assessed.x, intro.x);
  if ((page.viewportSize()?.width ?? 0) >= 1024) {
    near(platform.y, intro.y);
    near(platform.x, criteria.x);
    near(panels.y, assessed.y);
    near(panels.x, criteria.x);
  } else {
    near(platform.x, intro.x);
    near(panels.x, assessed.x);
  }
});

test("no unfilled template text reaches the page", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator("main").textContent()).not.toContain("${");
});
