# Phase 19 Report — Fix Media Upload Crash

## Root Cause & Fix
- In `src/components/admin/MediaUploadWithLimit.tsx`, `MediaUploadWithLimit` is a `'use client'` component registered at `admin.components.edit.Upload` in `src/collections/Media.ts`. Because Payload's `RenderServerComponent` only passes server props (`collectionSlug`, `uploadConfig`, `initialState`) to server components, `uploadConfig` was `undefined` at runtime, causing `@payloadcms/ui`'s `Upload` component to throw a `TypeError` (`const { crop, focalPoint } = uploadConfig`).
- Updated `src/components/admin/MediaUploadWithLimit.tsx` to read:
  - `collectionSlug` (`props.collectionSlug || 'media'`)
  - `uploadConfig` (`props.uploadConfig ?? getEntityConfig({ collectionSlug })?.upload` via `useConfig()`)
  - `initialState` (`props.initialState ?? initialState` via `useDocumentInfo()`)
  and pass them to `<Upload>`, while preserving `handleChangeCapture`, `handleDropCapture`, and the `MEDIA_SIZE_LIMITS.description` note below the upload box.

## Verification
- `pnpm lint`: passed (exit 0).
- `pnpm typecheck` (`tsc --noEmit`): passed (exit 0).
- **Dev Admin UI Checks (pending browser verification):** Attempted to run the 5 interactive admin checks via the browser subagent, which could not connect to Chrome DevTools (`ENOENT` for `C:\Users\anees\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`). Please verify on `http://localhost:3000/admin`:
  1. Media → Create new opens without the error page.
  2. A JPG under 2 MB uploads and shows a preview.
  3. A file over 2 MB shows the size error toast, not the error page.
  4. An existing media item opens and its alt text can be saved.
  5. A ticket's image field → "Create new" drawer opens and uploads.
