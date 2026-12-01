import { readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { wordmarkSvg } from "./wordmark-svg";

const FILE = "public/brand/wordmark.svg";

describe(FILE, () => {
  it("matches the logo source (regenerate with UPDATE_BRAND_SVGS=1 npx vitest run wordmark-svg)", () => {
    if (process.env.UPDATE_BRAND_SVGS === "1") writeFileSync(FILE, wordmarkSvg());
    expect(readFileSync(FILE, "utf8")).toBe(wordmarkSvg());
  });
});
