# Deployment Guide — AB Tours UAE

## 1. Repository & Hosting
- **GitHub repository:** `ablimo24x7/ab-tours-uae-website`
- **Vercel project:** Hosted under the **AB Group** Vercel team (Pro plan).
- **Automatic deployments:** Every push to `main` triggers a Vercel production build (`vercel.json` -> `pnpm run build:vercel`).

## 2. Database (Neon PostgreSQL)
- **Branches:**
  - `main`: Production database. Vercel injects `DATABASE_URL` (pooled, PgBouncer) and `DATABASE_URL_UNPOOLED` (direct).
  - `dev`: Local development database (`DATABASE_URI` in local `.env`). Never point `pnpm dev` or schema push at `main`.
- **Free-plan limits & upgrade guidance:**
  - **Storage:** 1 GB per project (current site + draft versions + media metadata uses well under 50 MB).
  - **Compute:** 100 compute-hours/month.
  - **Branches:** Up to 10 branches.
  - **Auto-suspend:** Compute suspends after **5 minutes of inactivity**, so the first request after a quiet period has a ~1–2 second cold start.
  - **When to upgrade:** Move to a paid Neon plan if cold starts on low-traffic periods are unacceptable (paid plans allow disabling auto-suspend), if Preview branches exceed 10, or if monthly compute exceeds 100 hours.

## 3. Media Storage (Vercel Blob)
1. In the **AB Group** Vercel team, create a **Blob** store and connect it to this project.
2. Confirm `BLOB_READ_WRITE_TOKEN` is set for **Production** (and **Preview** if previewing uploads).
3. Uploads larger than 4.5 MB (such as MP4 hero/adventure videos) use `clientUploads: true` in `@payloadcms/storage-vercel-blob`, uploading directly from the browser to Vercel Blob without hitting the 4.5 MB Vercel Function body limit.
4. After configuring the Blob store, upload a test video > 4.5 MB in `/admin` -> **Media** to confirm direct upload succeeds.

## 4. Environment Variables (Production & Preview)
Set all of the following in **Vercel -> Project Settings -> Environment Variables**:

| Variable | Notes |
|---|---|
| `DATABASE_URL` | Neon pooled connection string (provided by Neon integration) |
| `DATABASE_URL_UNPOOLED` | Neon direct connection string (used by `build:vercel` for migrations) |
| `PAYLOAD_SECRET` | Long random secret (unique per environment) |
| `NEXT_PUBLIC_SERVER_URL` | Full production URL with `https://` (e.g. `https://ab.tours` or final `.ae` domain, no trailing slash) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob read/write token |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (typically `587` or `465`) |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password |
| `EMAIL_FROM_NAME` | Sender display name (e.g. `AB Tours UAE`) |
| `EMAIL_FROM_ADDRESS` | Verified sender address on the sending domain |
| `PREVIEW_SECRET` | Random secret used by `/api/preview` |
| `CRON_SECRET` | Random secret sent by Vercel Cron (`Authorization: Bearer <CRON_SECRET>`) |

## 5. Database Migrations (`build:vercel`)
- Production schema changes **only** happen through committed Payload migrations (`src/migrations/`).
- To create a migration locally after editing collections/globals:
  ```bash
  pnpm payload migrate:create <descriptive_name>
  ```
- During Vercel deployment, `scripts/build-vercel.mjs` runs `pnpm payload migrate` against `DATABASE_URL_UNPOOLED` before `pnpm build`.
- **If a migration fails:** The Vercel build exits with a non-zero code and **the deployment is rejected**. The previous live deployment remains online and unaffected.

## 6. Scheduled Jobs (Vercel Cron)
`vercel.json` schedules two endpoints every 5 minutes (supported on Vercel Pro):
- `/api/payload-jobs/handle-schedules`
- `/api/payload-jobs/run`

Vercel automatically sends `CRON_SECRET` when configured in environment variables.

## 7. Domain, SSL & Email (SPF / DKIM)
1. In **Vercel -> Project Settings -> Domains**, add the AB Tours UAE `.ae` domain (and `www` redirect if desired).
2. Point the DNS `A` / `CNAME` records as instructed by Vercel and wait for automatic Let's Encrypt SSL provisioning.
3. Update `NEXT_PUBLIC_SERVER_URL` to the live `https://` `.ae` URL and redeploy.
4. **Email (SPF / DKIM):** Ensure the sending domain used in `EMAIL_FROM_ADDRESS` has valid **SPF** and **DKIM** DNS records configured for your SMTP provider so enquiry notifications do not land in spam.

## 8. Backups & Rollback
- **Database backups:** Use Neon's branching / point-in-time restore in the Neon console to create a recovery branch or restore before a given timestamp.
- **Blob export:** Use the `@vercel/blob` `list()` API or Vercel CLI/SDK script to download all objects from the Blob store for off-site archival.
- **Application rollback:** Use **Vercel -> Deployments -> Instant Rollback** to revert to any prior healthy deployment.
- **Reversing a migration:** If a deployed migration must be rolled back, run `pnpm payload migrate:down` against the target database (using `DATABASE_URL_UNPOOLED`) or commit a new forward migration that reverses the schema change.

## 9. Preview Deployments
Preview deployments must **never** connect to the production `main` database. Either:
- Enable Neon's Vercel integration for per-branch Preview databases (mind the 10-branch free-plan limit), or
- Point Preview `DATABASE_URL` / `DATABASE_URL_UNPOOLED` to the `dev` branch, or
- Keep deployment work on `main` only.
