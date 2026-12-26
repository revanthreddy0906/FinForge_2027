import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// The database is a stand-in (vault-stub.mjs) with made-up answers: payments 1 and 2 are the scam
// in case 1, and case 2 answers "locked".
const NO_DB = "http://localhost:3100";

const caseRow = (page: Page, no: number) =>
  page
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { level: 2, name: `Case ${String(no)}` }) });

async function flag(page: Page, no: number, ...payments: number[]) {
  const list = caseRow(page, no).getByRole("list", { name: /Press the ones that belong/ });
  for (const id of payments) {
    await list
      .getByRole("listitem")
      .nth(id - 1)
      .getByRole("button")
      .click();
  }
}

test("a wrong answer says how close it was, and the right one wins a digit", async ({ page }) => {
  await page.goto("/vault");
  await page.getByLabel("Play for your college").selectOption("cbit");
  await page.getByRole("button", { name: "Open case" }).first().click();
  await expect(page.getByRole("button", { name: "Check my flags" })).toBeDisabled();
  await flag(page, 1, 1, 5);
  await page.getByRole("button", { name: "Check my flags" }).click();
  await expect(page.getByText("You found 1 of 2 scam payments and blocked 1")).toBeVisible();

  await flag(page, 1, 5, 2);
  await page.getByRole("button", { name: "Check my flags" }).click();
  await expect(page.getByRole("heading", { name: "Cracked. Digit 1 is 4." })).toBeFocused();
  await expect(page.getByText("1 of 5 digits found")).toBeVisible();
  await expect(page.getByRole("table").getByText("CBIT", { exact: true })).toBeVisible();

  // The digit and the college are still there after a reload.
  await page.reload();
  await expect(page.getByText("1 of 5 digits found")).toBeVisible();
  await expect(page.getByLabel("Play for your college")).toHaveValue("cbit");
});

test("the fraud stamp never covers a payment's details", async ({ page, isMobile }) => {
  test.skip(isMobile, "On phones the stamp sits above the amount, clear of the details.");
  // Measured at rest: the stamp lands from a larger size.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/vault");
  await page.getByRole("button", { name: "Open case" }).first().click();
  await flag(page, 1, 3, 5, 10);
  const overlaps = await page.evaluate(() =>
    [...document.querySelectorAll(".case-stamp")].map((stamp) => {
      const range = document.createRange();
      const detail = stamp.previousElementSibling;
      if (detail) range.selectNodeContents(detail);
      return stamp.getBoundingClientRect().left < range.getBoundingClientRect().right;
    }),
  );
  expect(overlaps).toEqual([false, false, false]);
});

test("a case the database hasn't opened is explained", async ({ page }) => {
  await page.goto("/vault");
  await caseRow(page, 2).getByRole("button", { name: "Open case" }).click();
  await flag(page, 2, 1);
  await page.getByRole("button", { name: "Check my flags" }).click();
  await expect(page.getByText("This case isn't open yet.")).toBeVisible();
});

test("the page still works when the database is down", async ({ page }) => {
  await page.goto(`${NO_DB}/vault`);
  await expect(page.getByRole("heading", { level: 1, name: "Crack the vault" })).toBeVisible();
  await page.getByRole("button", { name: "Open case" }).first().click();
  await flag(page, 1, 1);
  await page.getByRole("button", { name: "Check my flags" }).click();
  await expect(page.getByText("The vault didn't answer.")).toBeVisible();
});

test("is accessible and fits the screen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/vault");
  await page.getByRole("button", { name: "Open case" }).first().click();
  await flag(page, 1, 1);
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
