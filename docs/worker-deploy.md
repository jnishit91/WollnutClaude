# Billing worker — hosting proposal (no spend yet)

The worker (`npm run worker`, BullMQ + Redis) bills per minute, auto-stops at
zero balance and syncs instance status. Vercel cannot run it. It is deployable
as-is: entrypoint `src/lib/jobs/worker.ts`, start script `worker`, optional
health endpoint `GET /health` when `WORKER_HEALTH_PORT` (or `PORT`) is set.

## Options (monthly, approx. Dec 2026 list — verify before buying)
| Option | Redis | Worker | Approx. total |
|---|---|---|---|
| Upstash Redis (pay-as-you-go/free tier) + Railway hobby service | ₹0–400 | ~₹420 ($5) | **₹420–820/mo** |
| Upstash + Render background worker (starter) | ₹0–400 | ~₹590 ($7) | ₹590–990/mo |
| Hetzner CX22 VPS (Docker: Redis + worker) | included | ~₹380 (€4.15) | **~₹380/mo**, most ops |
| Fly.io shared-cpu machine + Upstash | ₹0–400 | ~₹170–420 | ₹170–820/mo |

Recommendation: Upstash + Railway for the pilot (least ops, health checks,
logs); move to a VPS only if cost matters more than time. Do not buy until a
supply deal exists and Master Jain approves the spend.

## Env vars the worker host needs
- `DATABASE_URL` (same Postgres as Vercel)
- `REDIS_URL` (rediss:// from Upstash, or redis:// on a VPS)
- `E2E_API_TOKEN`, `E2E_PROJECT_ID`, `E2E_CONTACT_PERSON_ID` (once supply signed)
- `WORKER_HEALTH_PORT` or `PORT` (host health check)
- `NEXTAUTH_SECRET` only if shared code paths require it; no Razorpay keys needed

## Deploy checklist (when approved)
1. Create Redis, set env vars on worker host, deploy repo with start command `npm run worker`.
2. Confirm logs: billing-cron/status-sync started; `GET /health` returns ok.
3. Test with one pilot instance: per-minute deduction, low-balance warning at ₹100, auto-stop at zero.
