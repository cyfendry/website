# Deployment — cyfendry.com (existing Vercel project)

This repository stays connected to the **existing** Vercel project and domain. Nothing here changes the project, domain or DNS.

## Release
1. Review the Preview deployment Vercel builds for branch `claude/cyfendry-crestwell-build-dvpau1`.
2. Merge to `main` (production branch) to release.
3. Rollback: in Vercel → Deployments, "Promote to Production" the prior deployment, or `git revert`. Git tag `baseline/pre-transformation` marks the pre-change commit.

## Environment variables (Vercel → Project → Settings → Environment Variables)
| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No (defaults to https://cyfendry.com) | Canonical URLs, sitemap |
| `RESEND_API_KEY` + `INQUIRY_TO_EMAIL` | One delivery method | Form delivery via Resend |
| `INQUIRY_FROM_EMAIL` | With Resend | Verified sender, e.g. `Cyfendry Website <web@cyfendry.com>` |
| `INQUIRY_WEBHOOK_URL` | Alternative | POSTs JSON to a CRM/automation endpoint |
| `NEXT_PUBLIC_CRESTWELL_URL` | After Crestwell launch | Links About → Operating Divisions |
| `CAPABILITY_STATEMENT_PREVIEW` | Preview env only | `true` to review the unapproved capability statement |

Do not commit values. `.env.example` lists names only.

## Legacy URL redirects (next.config.mjs, permanent)
`/services` → `/capabilities` · `/workforce` → `/capabilities/professional-mission-support` · `/government` → `/government-contracting` · `/capability-statement` → `/government-contracting/capability-statement`.
Fragment links (e.g. `/workforce#youth`) land on the redirected page.

## Post-deploy checks
- `/sitemap.xml`, `/robots.txt` resolve; submit sitemap in Google Search Console.
- Submit each form once and confirm delivery.
- `/government-contracting/socioeconomic-designations` returns 404 until a designation is verified (intended).
