import { describe, expect, it } from "vitest";
import { initials, leadership, teamHeads, teamMembers } from "./team";

const everyone = [...leadership.flat(), ...teamHeads, ...teamMembers];

describe("team config", () => {
  it("lists each person once, with a role", () => {
    const names = everyone.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
    for (const m of everyone) expect(m.role.trim(), m.name).not.toBe("");
  });

  it("keeps the agreed order of ranks", () => {
    expect(leadership.map((row) => [...new Set(row.map((m) => m.role))])).toEqual([
      ["President"],
      ["Vice President"],
      ["General Secretary"],
    ]);
    for (const m of teamHeads) expect(m.role, m.name).toMatch(/\bHead\b/);
    for (const m of teamMembers) expect(m.role, m.name).not.toMatch(/\bHead\b/);
  });

  it("takes every teaser word for word from that person's intro", () => {
    for (const { name, profile } of everyone) {
      if (!profile) continue;
      expect(
        profile.intro.some((p) => p.includes(profile.teaser)),
        name,
      ).toBe(true);
    }
  });

  it("uses clean LinkedIn profile links, without tracking parameters", () => {
    for (const { name, profile } of everyone) {
      if (!profile?.linkedin) continue;
      expect(profile.linkedin, name).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[\w-]+$/);
    }
  });
});

describe("initials", () => {
  it.each([
    ["Pranathi Vemuri", "PV"],
    ["Mayank Raaj Naidu", "MN"],
    ["Y.V Meghashyam", "YM"],
    ["Sriram", "S"],
    ["", ""],
  ])("%s -> %s", (name, expected) => {
    expect(initials(name)).toBe(expected);
  });
});
