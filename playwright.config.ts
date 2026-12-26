import { defineConfig, devices } from "@playwright/test";

const NO_DB_PORT = 3100;
const DB_PORT = 3101;
const VAULT_PORT = 3102;
const VAULT_STUB_PORT = 3198;

/** Shared by both servers: registration forced open, Cloudflare's always-pass Turnstile keys. */
const baseEnv = {
  NEXT_PUBLIC_REGISTRATION_STATE: "open",
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
  TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
  FINFORGE_ALLOW_MEMORY_RATE_LIMIT: "1",
  // Blank = unset, even when .env.local has them. Upstash's sliding window is approximate and can
  // allow one extra try as the minute turns over, and tests shouldn't use the shared database.
  UPSTASH_REDIS_REST_URL: "",
  UPSTASH_REDIS_REST_TOKEN: "",
};

/** Fake Razorpay keys for the local stand-in (e2e/razorpay-stub.mjs). Not real credentials. */
const RAZORPAY_STUB_PORT = 3199;
const razorpayEnv = {
  RAZORPAY_KEY_ID: "rzp_test_e2estub0000",
  RAZORPAY_KEY_SECRET: "e2e-stub-secret-not-a-real-key",
  RAZORPAY_STUB_PORT: String(RAZORPAY_STUB_PORT),
};

const stagingUrl = process.env.E2E_SUPABASE_URL;
const stagingKey = process.env.E2E_SUPABASE_SECRET_KEY;
const stagingPublishableKey = process.env.E2E_SUPABASE_PUBLISHABLE_KEY;
const hasStaging = Boolean(stagingUrl && stagingKey && stagingPublishableKey);

const desktop = devices["Desktop Chrome"];
const mobile = { ...devices["Pixel 7"], viewport: { width: 360, height: 780 } };

/**
 * One production build, several servers:
 * - port 3100 has no database, for page, validation, error-recovery and rate-limit tests;
 * - port 3101 uses the STAGING database (never production) for the real registration flow.
 *   It only starts when E2E_SUPABASE_URL and E2E_SUPABASE_SECRET_KEY are set;
 * - port 3102 uses a local stand-in for the vault's database (e2e/vault-stub.mjs).
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { trace: "off" },
  projects: [
    {
      name: "desktop",
      testMatch: /(register-form|security-headers|admin-login|statements-page|team|home)\.spec\.ts/,
      use: { ...desktop, baseURL: `http://localhost:${String(NO_DB_PORT)}` },
    },
    {
      name: "mobile",
      testMatch: /(register-form|security-headers|admin-login|statements-page|team|home)\.spec\.ts/,
      use: { ...mobile, baseURL: `http://localhost:${String(NO_DB_PORT)}` },
    },
    {
      name: "desktop-engagement",
      testMatch: /(engagement|vault)\.spec\.ts/,
      use: { ...desktop, baseURL: `http://localhost:${String(VAULT_PORT)}` },
    },
    {
      name: "mobile-engagement",
      testMatch: /(engagement|vault)\.spec\.ts/,
      use: { ...mobile, baseURL: `http://localhost:${String(VAULT_PORT)}` },
    },
    ...(hasStaging
      ? [
          {
            name: "desktop-staging-db",
            testMatch: /register-flow\.spec\.ts/,
            use: { ...desktop, baseURL: `http://localhost:${String(DB_PORT)}` },
          },
          {
            name: "mobile-staging-db",
            testMatch: /register-flow\.spec\.ts/,
            use: { ...mobile, baseURL: `http://localhost:${String(DB_PORT)}` },
          },
          {
            // One device only: the flow signs one shared test organizer in and out.
            name: "admin-staging-db",
            testMatch: /admin-flow\.spec\.ts/,
            use: { ...mobile, baseURL: `http://localhost:${String(DB_PORT)}` },
          },
          {
            // One device only: the flow changes staging's shared selection state.
            name: "selection-staging-db",
            testMatch: /statements-flow\.spec\.ts/,
            use: { ...mobile, baseURL: `http://localhost:${String(DB_PORT)}` },
          },
        ]
      : []),
  ],
  // Playwright starts these in order, so the second server reuses the first one's build.
  webServer: [
    {
      command: `npm run build && npx next start -p ${String(NO_DB_PORT)}`,
      port: NO_DB_PORT,
      timeout: 240_000,
      reuseExistingServer: !process.env.CI,
      env: {
        ...baseEnv,
        SUPABASE_URL: "http://127.0.0.1:9/no-database",
        SUPABASE_SECRET_KEY: "e2e-no-database-configured",
        SUPABASE_PUBLISHABLE_KEY: "e2e-no-database-publishable",
      },
    },
    {
      command: "node e2e/vault-stub.mjs",
      url: `http://127.0.0.1:${String(VAULT_STUB_PORT)}/health`,
      reuseExistingServer: !process.env.CI,
      env: { VAULT_STUB_PORT: String(VAULT_STUB_PORT) },
    },
    {
      command: `npx next start -p ${String(VAULT_PORT)}`,
      port: VAULT_PORT,
      timeout: 60_000,
      reuseExistingServer: !process.env.CI,
      env: {
        ...baseEnv,
        SUPABASE_URL: `http://127.0.0.1:${String(VAULT_STUB_PORT)}`,
        SUPABASE_SECRET_KEY: "e2e-vault-stub-not-a-real-key",
        SUPABASE_PUBLISHABLE_KEY: "not-a-real-key-stub",
      },
    },
    ...(hasStaging
      ? [
          {
            command: "node e2e/razorpay-stub.mjs",
            url: `http://127.0.0.1:${String(RAZORPAY_STUB_PORT)}/health`,
            reuseExistingServer: !process.env.CI,
            env: razorpayEnv,
          },
          {
            command: `npx next start -p ${String(DB_PORT)}`,
            port: DB_PORT,
            timeout: 60_000,
            reuseExistingServer: !process.env.CI,
            env: {
              ...baseEnv,
              SUPABASE_URL: stagingUrl ?? "",
              SUPABASE_SECRET_KEY: stagingKey ?? "",
              SUPABASE_PUBLISHABLE_KEY: stagingPublishableKey ?? "",
              ...razorpayEnv,
              RAZORPAY_API_BASE: `http://127.0.0.1:${String(RAZORPAY_STUB_PORT)}`,
            },
          },
        ]
      : []),
  ],
});
