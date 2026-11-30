# Approved decisions

Decisions made by Beetrix360 and AB Tours that the build must follow. Newest first.

| Date | Decision |
|---|---|
| 30 Nov 2026 | **No Playwright or other e2e tests for the rest of the build, including phase 13.** Antigravity runs `pnpm lint`, `pnpm typecheck` and `pnpm build` only; Claude checks the pages in the browser at review. Do not write, change or run `pnpm test:e2e` or `pnpm test`. The phase 12 test files stay in the repository, unused, until Beetrix360 asks for a test run. |
| 30 Nov 2026 | Include **Ajman** as an emirate page (`/uae-experiences/ajman`) per AB Tours' Form 04 response (`Include Ajman? Yes`). |
| 30 Nov 2026 | Add **Attraction Ticket detail pages** (`/uae-experiences/attraction-tickets/{ticket}`) and **Destination detail pages** (`/international-holidays/{style}/{destination}`), built from existing C6 components. |
| 30 Nov 2026 | Add **Activities** (`/uae-experiences/activities` and `/uae-experiences/activities/{activity}`), replacing the "Day trips" section on emirate pages with "Activities" (showing activities first, then day trips, up to 6 cards). |
| 25 Nov 2026 | Rename **Multi-City Packages** to **UAE Packages** across labels, copy, and URLs (`/uae-experiences/uae-packages` and `/uae-experiences/uae-packages/{package}`), with permanent redirects from `/uae-experiences/multi-city-packages` and `/uae-experiences/multi-city-packages/{package}`. Packages support one or more emirates in `route`. |
| 21 Nov 2026 | **The developer runs the dev server.** Antigravity only writes code and runs commands that finish by themselves (lint, typecheck, build, install, git). |
| 21 Nov 2026 | **Dev first, tests later.** Phases are checked in the dev server in the browser, with lint and typecheck. Automated tests (Playwright, vitest) wait until phase 12. No command is waited on for more than 3 minutes. |
| 21 Nov 2026 | **Hosting: Vercel** (AB Group team, paid plan; GitHub `ablimo24x7/ab-tours-uae-website`). Vercel Blob for media (direct uploads, to get around the 4.5 MB limit) and Vercel Cron for scheduled publishing. |
| 21 Nov 2026 | **Database: Neon PostgreSQL, free plan, through the Vercel Marketplace.** Main branch for production (migrations only); `dev` branch for local development (schema push). Local PostgreSQL 18 is an optional fallback. |
| 21 Nov 2026 | **Front end first.** Build every public page with temporary prototype data (phase 02A) before the database and CMS. The database is set up at the start of phase 03. |
| 20 Nov 2026 | **No Docker.** Local development uses the PostgreSQL 18 server installed on the machine (Windows service `postgresql-x64-18`). |
| 20 Nov 2026 | Build a **day trip detail page** at `/uae-experiences/day-trips/{trip}` from existing C6 components. C6 has no design for it; the proposal lists every day trip as its own CMS item. |
| 20 Nov 2026 | Every form submission creates or matches a **client** in the CMS, and adds an **enquiry** linked to that client. |
| 20 Nov 2026 | **User hierarchy:** Admin above Editor, exactly as in the proposal's permission table. More roles would be a scope change. |
| 20 Nov 2026 | Logo and brand details are editable in the CMS. The approved C6 design is the default. |
| 19 Nov 2026 | Approved design: **Design C6** (`design/prototype-c6.html`). |
| 19 Nov 2026 | Main menu has only UAE Experiences, International Holidays and B2B & Corporate, centred between the logo and the Request a Quote button. |
| 19 Nov 2026 | Footer columns, after the logo column: B2B & Corporate, About Us, Resources, Contact. |
| 19 Nov 2026 | No gradient fades between sections. Section edges are straight. |
| 19 Nov 2026 | No design switcher (A/B/C) on the website. |
| 19 Nov 2026 | English only at launch. Arabic later, quoted separately. |
| 19 Nov 2026 | Brand showcase and enquiry platform only. No booking, cart, payment or OTA connection. |

## Still open (waiting for AB Tours)
- Include Ajman as an emirate page: yes or no.
- Destinations for each international holiday style, and the cruise routes.
- Final .ae domain.
- UAE tourism licence numbers.
- Reply-time promise and the email addresses for each enquiry route.
- Blob store: create in the AB Group Vercel team when phase 03 needs it.
- Cookie banner: wanted or not.
