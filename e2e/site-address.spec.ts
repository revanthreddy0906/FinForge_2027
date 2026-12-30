import { expect, test } from "./fixtures";

const site = "https://finforge.co.in";

test.describe("site address", () => {
  for (const [path, canonical] of [
    ["/", site],
    ["/register", `${site}/register`],
    ["/vault", `${site}/vault`],
  ] as const) {
    test(`${path} points search engines and share previews at the domain`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        new RegExp(`^${site}/opengraph-image`),
      );
    });
  }

  for (const host of ["finforge2027.vercel.app", "finforge-2027.vercel.app"]) {
    test(`${host} forwards to the same page on the domain`, async ({ request }) => {
      for (const [path, target] of [
        ["/", `${site}/`],
        ["/register?from=qr", `${site}/register?from=qr`],
        ["/statements/results", `${site}/statements/results`],
      ] as const) {
        const res = await request.get(path, { headers: { host }, maxRedirects: 0 });
        expect(res.status(), path).toBe(307);
        const location = new URL(res.headers().location ?? "");
        expect(location.href, path).toBe(target);
      }
    });
  }

  test("payment webhooks on an old address are not forwarded", async ({ request }) => {
    const res = await request.post("/api/payments/webhook", {
      headers: { host: "finforge2027.vercel.app" },
      data: "{}",
      maxRedirects: 0,
    });
    expect(res.status()).toBeGreaterThanOrEqual(400);
  });

  test("robots.txt and the sitemap use the domain", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain(`${site}/sitemap.xml`);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect([...sitemap.matchAll(/<loc>([^<]+)</g)].map((m) => m[1])).toEqual([
      site,
      `${site}/register`,
      `${site}/vault`,
    ]);
  });
});
