import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const option = (page: Page, name: RegExp) => page.getByRole("button", { name });
const pin = (page: Page) =>
  page.getByRole("list", { name: "Vault PIN" }).getByRole("listitem").allInnerTexts();

const scan = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id);

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function winFirstThree(page: Page) {
  await option(page, /account closes TONIGHT/).click();
  await page.getByRole("button", { name: "Next challenge" }).click();
  await option(page, /Quick Mart/).click();
  await page.getByRole("button", { name: "Next challenge" }).click();
  await option(page, /Decline the request/).click();
  await page.getByRole("button", { name: "Next challenge" }).click();
}

test("the prize pool leads to the vault", async ({ page }) => {
  await page.goto("/");
  await page
    .locator("#prizes")
    .getByRole("complementary", { name: "Crack the vault" })
    .getByRole("link")
    .click();
  await expect(page).toHaveURL("/vault");
  await expect(page.getByRole("heading", { level: 1, name: "Crack the vault" })).toBeVisible();
});

test("four games give the PIN and open the vault, by keyboard", async ({ page }) => {
  await page.goto("/vault");
  // A wrong pick explains itself and can't be picked again.
  await option(page, /Your courier/).press("Enter");
  await expect(
    page.getByText("This message is genuine. It asks you to keep the code"),
  ).toBeVisible();
  await expect(option(page, /Your courier/)).toHaveAttribute("aria-disabled", "true");

  await option(page, /account closes TONIGHT/).press("Enter");
  await expect(page.getByRole("heading", { name: "Correct. Digit 1 is 2." })).toBeFocused();
  await page.getByRole("button", { name: "Next challenge" }).press("Enter");
  await expect(
    page.getByRole("heading", { name: "Identify the unauthorised payment" }),
  ).toBeFocused();
  await option(page, /Quick Mart/).press("Enter");
  await page.getByRole("button", { name: "Next challenge" }).press("Enter");
  await option(page, /Decline the request/).press("Enter");
  await page.getByRole("button", { name: "Next challenge" }).press("Enter");

  const limit = page.getByRole("slider", { name: /Maximum payment allowed/ });
  await page.getByRole("button", { name: "Set the limit" }).press("Enter");
  await expect(
    page.getByText("This limit still allows ₹60,500 in fraudulent payments. Try a lower limit."),
  ).toBeVisible();
  await limit.press("Home");
  await page.getByRole("button", { name: "Set the limit" }).press("Enter");
  await expect(page.getByText("This limit also blocks Sunita's own")).toBeVisible();
  for (let i = 0; i < 8; i++) await limit.press("ArrowRight");
  await page.getByRole("button", { name: "Set the limit" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Correct. Digit 4 is 7." })).toBeFocused();

  await page.getByRole("button", { name: "Open the vault" }).press("Enter");
  await expect(page.getByRole("heading", { name: "The vault is open." })).toBeFocused();
  await expect(page.locator(".vault-door.is-open")).toBeInViewport();
  await expect(page.getByRole("link", { name: "Register your team" })).toBeVisible();
  expect((await pin(page)).map((t) => t.replace(/\D*(\d).*/s, "$1"))).toEqual(["2", "0", "2", "7"]);

  await page.getByRole("button", { name: "Start again" }).press("Enter");
  await expect(
    page.getByRole("heading", { name: "Identify the fraudulent message" }),
  ).toBeFocused();
});

test("digits won are still there after a reload", async ({ page }) => {
  await page.goto("/vault");
  await winFirstThree(page);
  await page.reload();
  await expect(page.getByText("Digit 3 is 2")).toBeAttached();
  await expect(page.getByRole("heading", { name: /Set a limit/ })).toBeVisible();
});

test("the vault is accessible, fits the screen and runs clean", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/vault");
  await option(page, /Your courier/).click();
  await page.waitForTimeout(300);
  expect(await scan(page)).toEqual([]);
  expect(await overflow(page)).toBe(0);
  await winFirstThree(page);
  await page.waitForTimeout(300);
  expect(await scan(page)).toEqual([]);
  expect(await overflow(page)).toBe(0);
  await page.getByRole("slider").fill("10000");
  await page.getByRole("button", { name: "Set the limit" }).click();
  await page.getByRole("button", { name: "Open the vault" }).click();
  await page.waitForTimeout(300);
  expect(await scan(page)).toEqual([]);
  expect(await overflow(page)).toBe(0);
  expect(errors).toEqual([]);
});
