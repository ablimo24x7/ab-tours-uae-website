# Admin blank on the live site: cause found and confirmed

Investigated by the reviewer (Claude) on 3 Dec 2026 with a local production build (`pnpm build`, then `next start -p 3001`) against the `dev` database. No code was changed.

## Cause
When `BLOB_READ_WRITE_TOKEN` is set (as it is on Vercel), `@payloadcms/storage-vercel-blob` with `clientUploads: true` adds a **provider** to the admin: `@payloadcms/storage-vercel-blob/client#VercelBlobClientUploadHandler`. Source: `@payloadcms/plugin-cloud-storage/dist/utilities/initClientUploads.js`, which pushes it into `config.admin.components.providers`.

`src/app/(payload)/admin/importMap.js` is generated on the developer's computer, where there's no token, so Blob is off. It has **no entry** for that provider: `grep -c storage-vercel-blob importMap.js` returns 0. On Vercel, Payload can't find the provider in the import map, so it renders nothing inside the provider, and the admin body stays empty.

## Proof (same build, same database)

| `BLOB_READ_WRITE_TOKEN` | `/admin/login` |
|---|---|
| not set | Login form shows within 1 second |
| set (dummy value in the valid format) | Blank page |

The server log with the token set says:
```
getFromImportMap: PayloadComponent not found in importMap {
  key: '@payloadcms/storage-vercel-blob/client#VercelBlobClientUploadHandler' ...
} You may need to run the `payload generate:importmap` command ...
```

## Fix (Antigravity)
1. In `src/payload.config.ts`, add the provider to `admin.dependencies`. This option exists in Payload 3.94.1 (`AdminDependencies` in `payload/dist/config/types.d.ts`), and it makes the import map always include the component, even when Blob is off locally:
   ```ts
   admin: {
     // ...
     dependencies: {
       vercelBlobClientUploadHandler: {
         type: 'component',
         path: '@payloadcms/storage-vercel-blob/client#VercelBlobClientUploadHandler',
       },
     },
   }
   ```
   Don't just regenerate the import map with a fake token: the dev server rewrites `importMap.js` automatically, and it would drop the entry again the next time it runs without a token.
2. Run `pnpm payload generate:importmap` (no token needed), and check that `importMap.js` now contains `VercelBlobClientUploadHandler`.
3. Run lint and typecheck.
4. Commit as "fix(admin): include Vercel Blob upload provider in import map". Don't push; the developer pushes.

## After the push (developer)
- Wait for the Vercel deploy, then open https://ab-tours-uae-website.vercel.app/admin. Because the live database has no users yet, it should show **Create first user**. Create your admin account there.
- Then upload one image in Media to check that uploads go to Vercel Blob.

## Also check (not the cause of the blank page)
The CSP `connect-src` in `next.config.ts` allows only `https://*.public.blob.vercel-storage.com` for Blob. Browser uploads with `clientUploads` may call a different Vercel host. After the fix is live, try uploading an image in the admin. If it fails, the browser console will name the blocked URL; add that host to `connect-src`.
