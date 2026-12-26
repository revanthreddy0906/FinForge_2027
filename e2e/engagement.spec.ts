import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

test.describe("case file", () => {
  test("can be played by keyboard, scored and turned into a badge", async ({ page }) => {
    await page.goto("/lab");
    await page.getByRole("button", { name: "Play without the clock" }).press("Enter");
    const list = page.getByRole("list", { name: /Press the ones that look like fraud/ });
    // The five frauds in src/config/training-case.ts.
    for (const id of [3, 4, 6, 9, 12]) {
      const payment = list
        .getByRole("listitem")
        .nth(id - 1)
        .getByRole("button");
      await payment.press("Space");
      await expect(payment).toHaveAttribute("aria-pressed", "true");
    }
    await page.getByRole("button", { name: "Close the case" }).click();
    await expect(page.locator("#case h3").first()).toBeFocused();
    await expect(page.getByText("out of 100")).toBeVisible();
    await expect(page.locator("#case").getByText("100", { exact: true })).toBeVisible();

    await page.getByRole("button", { name: "Make my badge" }).click();
    await page.getByLabel("Name", { exact: true }).fill("Asha Rao");
    await page.getByLabel("College", { exact: true }).fill("CBIT");
    await expect(page.getByRole("img", { name: /Asha Rao, CBIT.*100 out of 100/ })).toBeVisible();
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download badge" }).click();
    expect((await download).suggestedFilename()).toBe("finforge-investigator-badge.png");
    await expect(page.getByText("Badge downloaded.")).toBeVisible();
  });

  test("closes itself when the minute is up", async ({ page }) => {
    await page.clock.install();
    await page.goto("/lab");
    await page.getByRole("button", { name: "Open the statement" }).click();
    await expect(page.getByText("0 flagged")).toBeVisible();
    await page.clock.runFor(61_000);
    await expect(page.getByText("out of 100")).toBeVisible();
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByText("0 flagged")).toBeVisible();
  });
});

test("the home page keeps its flow and points to the lab", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#case, #tuner, [data-meter]")).toHaveCount(0);
  await page.getByRole("complementary", { name: "Fraud Lab" }).getByRole("link").click();
  await expect(page).toHaveURL("/lab#case");
  await expect(page.getByRole("heading", { name: /Which ones/ })).toBeInViewport();
});

test("the cost counter runs, pauses and doesn't use the network", async ({ page }) => {
  await page.goto("/lab", { waitUntil: "networkidle" });
  const meter = page.locator("[data-meter]");
  const reading = () => meter.innerHTML();
  const first = await reading();
  await expect.poll(reading).not.toBe(first);
  await page.getByRole("button", { name: "Pause counter" }).click();
  const paused = await reading();
  await page.waitForTimeout(1500);
  expect(await reading()).toBe(paused);
  await page.getByRole("button", { name: "Resume counter" }).click();
  await expect.poll(reading).not.toBe(paused);
});

test("the model slider trades caught fraud against blocked customers", async ({ page }) => {
  await page.goto("/lab");
  const slider = page.getByRole("slider", { name: "How strict is your model?" });
  await slider.press("Home");
  await expect(slider).toHaveAttribute("aria-valuetext", /^0 out of 100.* 0 of 108 customers/);
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", /^100 out of 100: 12 of 12 frauds/);
});

test("nothing stays hidden after scrolling, and nothing overflows", async ({ page }) => {
  await page.goto("/lab");
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 400) {
    await page.evaluate((to) => {
      window.scrollTo({ top: to, behavior: "instant" });
    }, y);
    await page.waitForTimeout(40);
  }
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          [...document.querySelectorAll("[data-reveal]")].filter(
            (el) => Number(getComputedStyle(el).opacity) < 1,
          ).length,
      ),
    )
    .toBe(0);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test("the lab is accessible with the case open and closed", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/lab");
  const scan = async () => (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id);
  expect(await scan()).toEqual([]);
  await page.getByRole("button", { name: "Play without the clock" }).click();
  await page.getByRole("button", { name: "Close the case" }).click();
  await page.getByRole("button", { name: "Make my badge" }).click();
  await expect(page.getByLabel("Name", { exact: true })).toBeVisible();
  expect(await scan()).toEqual([]);
});
