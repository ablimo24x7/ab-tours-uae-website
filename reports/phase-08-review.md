# Phase 08 — review by Claude (22 Nov 2026)

**Result: not passed yet — one real bug and one missing detail.** Phase 08's own pages work. The dev-server 500 from phase 07 turned out to be real, and I found its cause.

## Dev database repair (with the developer's approval)
- The phase 07 fix removed section-control fields. Payload's dev push then waited for an answer in the developer's terminal, so the dev server stopped responding.
- I stopped the dev server and aligned the Neon `dev` branch with the code in one transaction. The transaction was set to abort if any content table had rows; none did.
  - Added 5 columns: `section_controls_adventures_intro` and `section_controls_enquiry_band_intro` on emirates; `section_controls_enquiry_band_intro` on day_trips, holiday_styles and b2b_services.
  - Dropped 7 unused heading columns, on emirates (1), day_trips (3) and packages (3).
- All 236 tables now match the phase 07 migration snapshot, and the dev server starts without questions.
- To prevent a repeat, I added a rule to `AGENTS.md` and `00-Project-Rules.md`: a phase that renames or removes fields must list them, and say what to answer in the terminal.

## Phase 07 dev 500 — cause found
Antigravity's phase 07 report blamed a stale dev bundle. That's wrong: a freshly started dev server gave the same 500. The dev log shows the real error:

```
Error: Invalid src prop (/images/placeholders/uae-landscape.jpg) on `next/image` does not match `images.localPatterns` configured in your `next.config.js`
```

- `src/content/cmsMappers.ts` (line 38) gives every CMS item without a photo the placeholder `/images/placeholders/uae-landscape.jpg`.
- `next.config.ts` only allows local images from `/api/media/file/**`, and **the file doesn't exist** (there is no `public/images/placeholders/`).
- The production build didn't fail on it, but the image would be broken there.

Every page that shows a CMS item without a photo is affected, which is almost every page until real photos are uploaded.

## Phase 08 checks (temporary CMS content on a review dev server, then deleted)
| Page | Result |
|---|---|
| Holiday style: intro, destination card, "Destinations" heading override, extra section, quote pre-fill "{style}: {destination}" | Pass (apart from the 500 above) |
| Holiday style: **card note** on destination cards | **Missing.** The style's `cardNote` doesn't appear (prompt 08 requires it). |
| Bespoke from the CMS: intro and steps | Pass |
| B2B service: intro, "what we handle" with heading override, "Visit AB Transport" external link, hidden "How we work" stays hidden | Pass |
| Guide article and blog post: intro or summary plus rich-text body | Pass |
| FAQs page shows a CMS question and answer | Pass (200) |
| 404 uses the Site Settings title and text | Pass |
| All 22 phase 08 URLs with the fallback content, plus `/nope` → 404 | Pass |
| Lint, typecheck, build | Pass |

The test content was deleted, and the 404 settings were restored to their original text ("Page not found …").

## Fix list for Antigravity
> Phase 08 review fixes. Do only these:
> 1. **Placeholder image (blocking — this is the real cause of the phase 07 dev 500).**
>    - `src/content/cmsMappers.ts` uses `/images/placeholders/uae-landscape.jpg` for items without a photo, but the file doesn't exist and `next.config.ts` `images.localPatterns` only allows `/api/media/file/**`, so `next/image` throws in dev.
>    - Add a real placeholder image at `public/images/placeholders/uae-landscape.jpg`: a plain photo-free graphic in the brand's cream/sand tones, no text, about 1600 × 1200. Add `{ pathname: '/images/**' }` to `images.localPatterns`.
>    - Correct the phase 07 report: the cause was this, not a stale bundle.
> 2. **Card note.** Show the holiday style's `cardNote` on its destination cards, as in the prototype (`#/international-holidays/easy-visa-destinations`).
> 3. No schema change. Run lint, typecheck and build, commit, and update `reports/phase-08.md`.

## For the developer
- Start `pnpm dev` again; I stopped it to repair the database. It won't ask any questions now.
- After the fixes, push. Nine commits are waiting.

---

# Phase 08 — re-check (22 Nov 2026)

**Result: passed.** Commit `0af12a3` adds `public/images/placeholders/uae-landscape.jpg` (1600 × 1200 cream gradient, no text), allows `/images/**` in `images.localPatterns`, and shows the style's card note on destination cards.

Tested on a review dev server with photo-less CMS content (an emirate, a day trip, a destination and a holiday style), deleted afterwards:
- `/`, the emirate page, the day trips list and detail, and the holiday style page all return **200**; the dev log has no `Invalid src prop` errors;
- `/_next/image` serves the placeholder (200, image/jpeg);
- the card note appears on the holiday style's destination cards.

Lint and typecheck pass. Not pushed yet (`main` is 9 commits ahead of GitHub).
