# Bug: the live admin is blank (existed before phase 14)

Found on 3 Dec 2026 while reviewing 14A. The live site runs `0ae0f1b`, which has no 14A code.

## What happens
- https://ab-tours-uae-website.vercel.app/admin/login and `/admin/create-first-user` both show a blank white page, in the developer's Chrome and in Claude's browser.
- The live database has no admin user yet: `GET /api/users/init` returns `{"initialized":false}`. So nobody can create the first user or log in.
- **Locally**, `/admin/login` does render (checked on `pnpm dev` with the 14A changes), but only after a very long first compile, about 5 minutes.

## What I checked (facts)
- The HTML and the React Server Components data for `/admin/create-first-user` are complete. They contain `CreateFirstUser`, `template-minimal` and the `confirm-password` field, and every lazy reference (`$L…`) has a matching row, so nothing is missing from the server data.
- **In the browser:**
  - all JS and CSS chunks return 200;
  - no request fails;
  - the console shows no errors;
  - the page doesn't reload in a loop.
- The `<body>` contains only Payload's shell: the toasts `<section>`, the modal container and the portal. The page segment (the form) is never added to the page.
- `GET /api/users/me` returns `{"user":null}`, as expected.
- The installed versions match Payload's peer dependencies: Next 16.4.6, React 19.2.9, Payload 3.94.1.

## Task for Antigravity
1. Reproduce it with a **production build** locally. The developer runs `pnpm build` and then `pnpm start`, pointed at the `dev` database. Check whether `/admin/login` renders in a production build. Dev mode does render it.
2. **Find the cause.** Candidates to check, but **don't guess; confirm each one:**
   - the CSP in `next.config.ts` (look for blocked requests or blocked inline scripts in Chrome DevTools → Console / Issues);
   - a custom admin component that suspends or throws on the client in production (`AdminLogo`, `AdminIcon`, `EnquiryExportButton`, and in 14A `AdminNavHeader`, `AdminAvatar`, `AdminFonts`);
   - `withPayload(nextConfig, { devBundleServerPackages: false })`, and anything else that differs between dev and production builds.
3. **Fix the cause.** Then confirm in the production build that the login and create-first-user pages render, and that logging in shows the dashboard.
4. Write `reports/bug-admin-blank-production-fix.md`, covering:
   - the cause;
   - how you confirmed it;
   - the fix;
   - screenshots of the login page in the production build.
5. Run lint and typecheck. Commit as "fix(admin): blank admin in production build". Don't push; the developer pushes after review.
