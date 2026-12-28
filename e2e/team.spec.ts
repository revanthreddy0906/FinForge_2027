import { expect, test } from "./fixtures";

test("the team page is offline and nothing links to it", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href*="/team"]')).toHaveCount(0);
  const response = await page.goto("/team");
  expect(response?.status()).toBe(404);
});

// The page is offline until the team is announced (see src/config/nav.ts). When it returns, delete
// the test above, change describe.skip to describe, and add "/team" to security-headers.spec.ts.
test.describe.skip("team page", () => {
  test("is reached from the main nav and the footer", async ({ page, isMobile }) => {
    const requested: string[] = [];
    page.on("request", (r) => requested.push(new URL(r.url()).pathname));
    await page.goto("/");
    const footerLink = page.getByRole("contentinfo").getByRole("link", { name: "Team" });
    await footerLink.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    // The footer link must not load the page before anyone asks for it.
    expect(requested).not.toContain("/team");

    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Main" })
      .or(page.locator("#mobile-menu"))
      .getByRole("link", { name: "Team" })
      .filter({ visible: true })
      .click();
    await expect(page).toHaveURL("/team");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "The team behind FinForge 2027",
    );
  });

  test("lists everyone in order and fits the screen", async ({ page }) => {
    await page.goto("/team");
    const main = page.getByRole("main");
    const names = await main.getByRole("heading", { level: 2 }).allTextContents();
    expect(names.slice(0, 5)).toEqual([
      "Pranathi Vemuri",
      "Mayank Raaj Naidu",
      "Partheev Kouda",
      "Krisha Bukka",
      "Rahul Pathlavath",
    ]);
    await expect(main.getByRole("article")).toHaveCount(16);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });

  test("opens an intro from anywhere on the card, and closes it again", async ({ page }) => {
    await page.goto("/team");
    const card = page.getByRole("article").filter({ hasText: "Revanth Reddy Lingala" }).first();
    const button = card.getByRole("button", { name: "Read intro from Revanth Reddy Lingala" });
    const dialog = page.getByRole("dialog", { name: "About Revanth Reddy Lingala" });

    // A click on the photo, not on the button's text.
    await card.click({ position: { x: 20, y: 20 } });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/revanth-reddy-lingala",
    );
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();

    await page.keyboard.press("Enter");
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();

    await button.click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(4, 4);
    await expect(dialog).toBeHidden();
  });

  test("says so when an intro is still to come", async ({ page }) => {
    await page.goto("/team");
    const card = page.getByRole("article").filter({ hasText: "Mayank Raaj Naidu" });
    await expect(card.getByText("Intro coming soon")).toBeVisible();
    await expect(card.getByRole("button")).toHaveCount(0);
  });
});
