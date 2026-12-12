# Phase 21 review (Claude, 12 Dec)

Commit `2217d1e`, not pushed. **Code approved.**

- New `extraStops` array on packages (`name` + optional `emirate`). The migration only creates `packages_extra_stops` and `_packages_v_version_extra_stops`, with their foreign keys and indexes. The `down` drops them.
- `cmsMappers.ts`: `route` = the emirate names, then the extra stop names. `routeEmirates` = the emirate names plus the extra stops' emirates, de-duplicated.
- The emirate page filter now uses `routeEmirates`. Packages are fetched with `depth: 2`, so `extraStops.emirate.name` is populated.
- Script B1 adds `{ name: 'Al Ain', emirate: abu-dhabi }` to Heritage Trails (package id 8), skips it if already there, and keeps any existing stops. The old Al Ain emirate lookup is removed.
- Lint and typecheck: exit 0. Live dry run: B1 Al Ain is to-do. 60 SKIP.
- Antigravity did not do the dev page check (the dev server wasn't running).

## Found during this review (not caused by phase 21)
The live dry run also wanted to re-add "Who we are" (B3). The live Company Profile has lost it, although its latest published version still has it.

Cause: the Editorial Text & Image block uses a fixed `dbName: 'ed_txt_img'`, so pages and every collection with `extraSections` share one table. Saving package 11 (done for phase 20) deleted page 11's block rows. See `prompts/22-Fix-Shared-Editorial-Block-Table.md`.

Pushing phase 21 is safe: Heritage Trails is package 8, and no page with id 8 has an editorial block. But "Who we are" should only be restored after phase 22.
