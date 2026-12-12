# Phase 19 review (Claude, 12 Dec)

Commit `18dc47a`, not pushed.

## Code: approved
- Only `MediaUploadWithLimit.tsx` changed, plus the report.
- It now gives `<Upload>` the 3 props Payload's own default passes:
  - `collectionSlug`;
  - `uploadConfig`, from `useConfig().getEntityConfig`;
  - `initialState`, from `useDocumentInfo()`.

  This fixes the TypeError (`const { crop, focalPoint } = uploadConfig` on undefined).
- All hooks run before the `if (!uploadConfig) return null` guard, so the hook order is safe.
- The size check and the "Images up to 2 MB" note are kept.
- `pnpm lint`: exit 0. `pnpm typecheck`: exit 0.

## Browser check: waiting for a dev admin sign-in
Antigravity could not run the admin checks. Claude can't sign in, because that needs a password.
