# Launch Checklist — AB Tours UAE

Complete every item before pointing the live `.ae` domain to production.

## 1. Infrastructure, DNS & SSL
- [ ] `.ae` domain (and `www` redirect) added in Vercel Project Settings -> Domains.
- [ ] DNS records updated and SSL certificate active (`https://` loads with valid lock icon).
- [ ] `NEXT_PUBLIC_SERVER_URL` set to the live `https://` `.ae` URL.
- [ ] `BLOB_READ_WRITE_TOKEN` set and a test video (> 4.5 MB) uploaded successfully in `/admin` -> Media.
- [ ] All production environment variables set (`PAYLOAD_SECRET`, `PREVIEW_SECRET`, `CRON_SECRET`, `SMTP_*`, `EMAIL_FROM_*`).
- [ ] Vercel Cron jobs (`/api/payload-jobs/handle-schedules` and `/api/payload-jobs/run`) verified active in Vercel -> Cron Jobs.

## 2. Users & Security
- [ ] AB Tours' permanent **Admin** and **Editor** accounts created in `/admin` -> Users (minimum 10 characters, uppercase, lowercase, and number/symbol).
- [ ] Temporary / test Editor account (`SEED_EDITOR_EMAIL`) removed or deactivated.
- [ ] Confirm SMTP delivery by submitting a test enquiry on `/contact/request-a-quote`.

## 3. CMS Settings & Recipients
- [ ] **Settings -> Form Settings -> Enquiry recipient emails** filled for Leisure UAE, Outbound Holidays, and B2B & Corporate (`uae@ab.tours` or final team addresses).
- [ ] **Settings -> Site Settings -> Analytics ID** filled (Google Analytics `G-...` or GTM `GTM-...`).
- [ ] **Settings -> Contact Details** verified: office address, phone, WhatsApp number, email, office hours, map link, social links, licence number (`1069637`).
- [ ] **Settings -> Branding** verified: full-colour logo, white logo (for dark heroes), favicon, and default social share image uploaded.

## 4. Content & Media Review (Launch Blockers)
- [ ] Re-run the corrected 12F import (`pnpm import:client-content`) if needed and publish all approved draft content in `/admin` (Homepage, Emirates, Activities, Day Trips, UAE Packages, Tickets, Destinations, B2B Services, Company Profile).
- [ ] Review and publish the **Ajman** emirate page (`/uae-experiences/ajman`) and add it to the navigation/overview if desired.
- [ ] Draft and publish the **legal pages** (`/privacy-policy`, `/terms`) so their links appear in the footer (AB Tours asked Beetrix360 to draft standard versions).
- [ ] Approve or adjust the 81 shortened text fields listed in `docs/client-content/2026-11-24/parsed/overflow.json` and `reports/phase-12F.md`.
- [ ] Replace all placeholder media (`credit: "Placeholder — Unsplash"`, `"Placeholder — Pexels"`, and `partner-logo-placeholder.svg`) with AB Tours' approved photos/videos (see the 155 media rows in `reports/phase-12F.md`).
- [ ] Replace `"Partner logo 1"`–`"Partner logo 6"` in **Partners** with real partner names, logos, websites, and `Permission confirmed` checked (or delete unused placeholders).
- [ ] Confirm no text placeholders (`[Phone]`, `[Email]`, `[Office hours]`, `[response time]`, `[Group description]`, `[UAE tourism licence numbers]`) remain on published pages.
- [ ] Decide on **Ajman** (`04 Emirate Pages.docx`: Include Ajman? = Yes) and legal pages (`/privacy-policy`, `/terms`) — publish legal pages so footer links appear.

## 5. SEO & Redirects
- [ ] Submit `https://<domain>/sitemap.xml` in Google Search Console.
- [ ] Verify `/robots.txt` allows indexing on the production domain.
- [ ] Add any legacy AB Tours URL 301 redirects in `/admin` -> **Redirects** (in addition to `/uae-experiences/multi-city-packages` -> `/uae-experiences/uae-packages`).
