# Running SamaSalt-Mitra (owner)

How the live service is watched, backed up and kept inside the free plan.

## 1. Is it working? (automatic)

- **Live site check** (`.github/workflows/monitor.yml`) is set for every 3 hours on GitHub: the home
  page answers, **a real medicine check works** ("Dolo 650", not logged), `/api/health` is ok, the
  Jan Aushadhi and Kendra lists are loaded, and today's photo reads are under 80% of
  `DAILY_PHOTO_LIMIT`. When a check fails, GitHub emails the repository owner. GitHub delays
  scheduled runs: in practice they come every **6 to 14 hours** (measured 22-30 Nov 2026). It caught
  the outage of 24 Nov 2026.
  - Make sure GitHub emails you: GitHub → Settings → Notifications → **Actions** → tick
    "Email" and "Only notify for failed workflows".
  - Run it by hand: repository → **Actions** → **Live site check** → **Run workflow**.
  - GitHub pauses scheduled checks after 60 days with no commit; it shows a button to turn them back on.
- **Tests** (`.github/workflows/test.yml`) run every test on each push and pull request.
- Errors in the Worker: Cloudflare dashboard → Workers → `samasalt-mitra` → **Logs** (observability
  is on in `wrangler.toml`).

## 2. Backups

| What | How | Keeps |
|---|---|---|
| Cloudflare D1 **Time Travel** (automatic) | Restore the database to any minute: `npx wrangler d1 time-travel restore samasalt-mitra --timestamp=2026-11-19T10:00:00+05:30` (from `worker/`) | Last **7 days** on the free plan (30 days on Workers Paid) |
| **Backup file** on your computer | `node tools/backup.mjs` (live) or `node tools/backup.mjs --staging`, once a week and before every "make live" | The newest 12 files in `backups/` |

- A backup file holds staff names and Kendra phone numbers: it stays on your computer. `backups/` is
  in `.gitignore`; never upload it to GitHub or share it.
- Restore a backup file into an **empty** database only, e.g. a new test database:
  `npx wrangler d1 execute <db> --remote --file backups/<file>.sql`.
- Before restoring anything on the live database, take a fresh backup first.

## 3. Free plan limits (what to watch)

All limits are for the whole Cloudflare account: **live and the test site together**. They reset at
midnight UTC (5:30 am IST).

| Cloudflare free plan | Limit | What one check uses (since 2.0.14-2.0.21) | Protection |
|---|---|---|---|
| D1 rows read | 5 million a day; when used up, logging stops (checks still answer from the copies deployed with the app) | About 0 from memory; about 20 when a Worker starts; a PIN 1; `/impact` 1 row an hour | Lists in memory and in files; no table is scanned per check |
| D1 rows written | 100,000 a day | 3 per real check (+1 per photo); a test check 0; the same medicine again in a visit 0 | Big loads (Kendra list, PIN locations) one per day |
| Workers requests | 100,000 a day | 1 per check (brand, Kendra and Jan Aushadhi files are free) | `LIMIT_CHECK` 30 a minute per address |
| Files read in one request | about 50 | At most 38 (Kannada/Hindi names) | Sounds-like index; the local search set fails above 50 |
| Workers AI (photo and prescription reading) | 10,000 "Neurons" a day | A photo is estimated at about 70 Neurons (not measured yet: roadmap C1) | `DAILY_PHOTO_LIMIT` 1,500 a day; `PHOTO_PER_DEVICE` 10 a day; `LIMIT_PHOTO` 12 a minute per address |
| D1 storage | 5 GB | - | Today well under 100 MB |

Estimated capacity on the free plan: about 30,000 typed checks a day (writes are the first limit).

**How to look (each reads no rows from the database):**
- Today's database use: `npx wrangler d1 info samasalt-mitra` (from `worker/`): `rows_read_24h`, `rows_written_24h`.
- Which queries read most: `npx wrangler d1 insights samasalt-mitra --timePeriod 1d --sort-type sum --sort-by reads`.
- Photos today: `/api/health` → `usage.photo_reads` / `usage.photo_cap`.

**Rules that keep it inside the plan:**
- The search set runs on this computer: `node --import ./test/register-md.mjs evals/run_search_evals.mjs`
  (about 15 seconds, no Cloudflare use). On a site, only `SMOKE=20`, and it is never logged.
- Back up before each deploy (`node tools/backup.mjs`): it also makes the Jan Aushadhi copy and the
  Kendra files that are deployed with the app.

If the photo warning comes often with real patients (not abuse), raise `DAILY_PHOTO_LIMIT` a little, or
move to Workers Paid (US$5 a month minimum; it includes 25 billion rows read and 50 million written a
month).

## 4. Monthly impact report

`/impact` → **Period** (a month) → **Download CSV** or **Print / save as PDF**. Real lookups only;
test traffic is never counted. Useful for PMBI and partners.
