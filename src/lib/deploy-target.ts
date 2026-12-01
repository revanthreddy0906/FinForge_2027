/**
 * Where this build runs, so the code works the same on Vercel, Netlify and a local machine.
 *
 * `next.config.ts` works this out once at build time (`detectDeployTarget`) and inlines it as
 * NEXT_PUBLIC_DEPLOY_HOST / NEXT_PUBLIC_DEPLOY_ENV, so the server, the proxy and the browser all
 * see the same answer. Each host builds production and previews separately, so a build-time
 * value is exact.
 */

export type DeployHost = "vercel" | "netlify" | "local";
export type DeployEnv = "production" | "preview" | "development";

export interface DeployTarget {
  host: DeployHost;
  env: DeployEnv;
}

/** Reads the build variables each host sets: VERCEL / VERCEL_ENV, or NETLIFY / CONTEXT. */
export function detectDeployTarget(vars: Record<string, string | undefined>): DeployTarget {
  if (vars.VERCEL === "1") {
    const env =
      vars.VERCEL_ENV === "production"
        ? "production"
        : vars.VERCEL_ENV === "preview"
          ? "preview"
          : "development";
    return { host: "vercel", env };
  }
  if (vars.NETLIFY === "true") {
    const env =
      vars.CONTEXT === "production"
        ? "production"
        : vars.CONTEXT === "deploy-preview" || vars.CONTEXT === "branch-deploy"
          ? "preview"
          : "development";
    return { host: "netlify", env };
  }
  return { host: "local", env: "development" };
}

function asHost(value: string | undefined): DeployHost {
  return value === "vercel" || value === "netlify" ? value : "local";
}

function asEnv(value: string | undefined): DeployEnv {
  return value === "production" || value === "preview" ? value : "development";
}

/** The host this build was made for. "local" for `next dev`, CI and e2e builds. */
export const DEPLOY_HOST: DeployHost = asHost(process.env.NEXT_PUBLIC_DEPLOY_HOST);

/** "production" | "preview" | "development" for this build. */
export const DEPLOY_ENV: DeployEnv = asEnv(process.env.NEXT_PUBLIC_DEPLOY_ENV);
