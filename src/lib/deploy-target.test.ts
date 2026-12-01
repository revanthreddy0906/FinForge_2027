import { describe, expect, it } from "vitest";
import { detectDeployTarget } from "./deploy-target";

describe("detectDeployTarget", () => {
  it("reads Vercel's build variables", () => {
    expect(detectDeployTarget({ VERCEL: "1", VERCEL_ENV: "production" })).toEqual({
      host: "vercel",
      env: "production",
    });
    expect(detectDeployTarget({ VERCEL: "1", VERCEL_ENV: "preview" })).toEqual({
      host: "vercel",
      env: "preview",
    });
    expect(detectDeployTarget({ VERCEL: "1", VERCEL_ENV: "development" }).env).toBe("development");
  });

  it("reads Netlify's build variables", () => {
    expect(detectDeployTarget({ NETLIFY: "true", CONTEXT: "production" })).toEqual({
      host: "netlify",
      env: "production",
    });
    expect(detectDeployTarget({ NETLIFY: "true", CONTEXT: "deploy-preview" }).env).toBe("preview");
    expect(detectDeployTarget({ NETLIFY: "true", CONTEXT: "branch-deploy" }).env).toBe("preview");
    expect(detectDeployTarget({ NETLIFY: "true", CONTEXT: "dev" }).env).toBe("development");
  });

  it("treats anything else as a local development build", () => {
    expect(detectDeployTarget({})).toEqual({ host: "local", env: "development" });
    expect(detectDeployTarget({ VERCEL_ENV: "production" })).toEqual({
      host: "local",
      env: "development",
    });
  });
});
