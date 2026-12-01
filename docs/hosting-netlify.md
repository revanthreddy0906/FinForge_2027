# Hosting on Netlify Free (trial)

Why: the project spends no money. Vercel's Hobby plan is for "personal or non-commercial use"
only, and registration collects ₹699 per person, so production may need a host whose free plan
allows commercial use. Netlify's does. Research and sources: project thread "Keep hosting free
within limits" (1 Dec 2026).

## What changed in the code

- `src/lib/deploy-target.ts` works out the host (`vercel` | `netlify` | `local`) and environment
  (`production` | `preview` | `development`) at build time from `VERCEL`/`VERCEL_ENV` or
  `NETLIFY`/`CONTEXT`. `next.config.ts` inlines them as `NEXT_PUBLIC_DEPLOY_HOST/ENV`.
- Sentry and PostHog run in production on either host. Vercel Analytics/Speed Insights only on
  Vercel. The load-test rate-limit key only ever works on a Vercel preview.
- The visitor IP for rate limiting comes from `x-nf-client-connection-ip` on Netlify (clients can
  prepend values to `x-forwarded-for` there) and from `x-forwarded-for`/`x-real-ip` on Vercel.
- `RAZORPAY_API_BASE` (e2e stand-in) is honoured only in local builds.

## Free plan budget (300 credits a month, hard cap)

When credits run out every site on the account pauses until the next cycle, so watch the usage
page. Costs: production deploy 15 credits (deploy previews and branch deploys are free),
bandwidth 20 credits per GB, 2 credits per 10,000 requests, compute 10 credits per GB-hour.
Batch production deploys, and never run k6 load tests against a hosted site.

## Trial setup (staging data only)

1. Sign up at app.netlify.com with GitHub (Free plan, no card).
2. Add new project > Import from Git > GitHub > `FinForge_2027`. Branch to deploy: the trial
   branch. Build settings are read from `netlify.toml`.
3. Environment variables (Project configuration > Environment variables): the **staging** values
   from Vercel Preview: `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_PUBLISHABLE_KEY`,
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `TURNSTILE_HOSTNAMES`
   (add the `*.netlify.app` name), `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`,
   `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (test keys), `NEXT_PUBLIC_REGISTRATION_STATE=open`.
   Leave out the Sentry and PostHog variables so the trial sends nothing to production tools.
4. Cloudflare Turnstile: add the `*.netlify.app` hostname to the widget.
5. Netlify Free has no password protection, so the trial URL is public. Delete the project after
   the trial.
