import { describe, expect, it } from "vitest";
import { buildConfirmationEmail } from "./confirmation";

const details = { reference: "FF27-0007", teamName: "Ledger Hawks", amountPaise: 349500 };

describe("buildConfirmationEmail", () => {
  it("gives the team, reference, amount and dates in both versions", () => {
    const { subject, text, html } = buildConfirmationEmail(details);
    expect(subject).toBe("Registration confirmed: FF27-0007 | FinForge 2027");
    for (const version of [text, html]) {
      for (const fact of ["Ledger Hawks", "FF27-0007", "₹3,495", "20–21 March 2027"]) {
        expect(version).toContain(fact);
      }
    }
  });

  it("escapes a team name that contains HTML", () => {
    const { html } = buildConfirmationEmail({
      ...details,
      teamName: `<img src=x onerror="a">&'`,
    });
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;");
  });

  it("is identical for the same input, so repeats are recognised as duplicates", () => {
    expect(buildConfirmationEmail(details)).toEqual(buildConfirmationEmail(details));
  });
});
