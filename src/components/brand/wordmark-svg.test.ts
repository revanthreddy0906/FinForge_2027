import { readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { padlockSvg, wordmarkSvg } from "./wordmark-svg";

/*
 * Static brand files must match their source. Regenerate them with
 * UPDATE_BRAND_SVGS=1 npx vitest run wordmark-svg
 */
const update = process.env.UPDATE_BRAND_SVGS === "1";

describe("static brand SVGs", () => {
  it("public/brand/wordmark.svg matches the logo source", () => {
    if (update) writeFileSync("public/brand/wordmark.svg", wordmarkSvg());
    expect(readFileSync("public/brand/wordmark.svg", "utf8")).toBe(wordmarkSvg());
  });

  it("public/brand/padlock.svg matches the logo source", () => {
    if (update) writeFileSync("public/brand/padlock.svg", padlockSvg());
    expect(readFileSync("public/brand/padlock.svg", "utf8")).toBe(padlockSvg());
  });
});
