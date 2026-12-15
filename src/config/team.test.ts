import { describe, expect, it } from "vitest";
import {
  initials,
  officeHolders,
  organisingCommittee,
  team as everyone,
  teamHeads,
  teamMembers,
} from "./team";

describe("team config", () => {
  it("lists each person once, with a role", () => {
    const names = everyone.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
    for (const m of everyone) expect(m.role.trim(), m.name).not.toBe("");
  });

  it("keeps the agreed order of ranks", () => {
    expect(officeHolders.map((m) => m.role)).toEqual([
      "President",
      "Vice President (Operations)",
      "Vice President (Production)",
      "General Secretary",
    ]);
    expect(everyone).toEqual([...officeHolders, ...teamHeads, ...teamMembers]);
    for (const m of teamHeads) expect(m.role, m.name).toMatch(/^Head of /);
    for (const m of teamMembers) expect(m.role, m.name).toMatch(/^Incharge of /);
  });

  it("keeps the organising committee off the page for now", () => {
    const shown = new Set(everyone.map((m) => m.name));
    for (const m of organisingCommittee) expect(shown.has(m.name), m.name).toBe(false);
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

  it("gives everyone with an intro a photo too", () => {
    for (const m of everyone) if (m.profile) expect(m.photo, m.name).toBeDefined();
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
