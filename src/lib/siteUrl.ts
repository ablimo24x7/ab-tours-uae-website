/**
 * The public address of the website, without a trailing slash.
 * Order: NEXT_PUBLIC_SERVER_URL, then the production domain Vercel provides
 * automatically (VERCEL_PROJECT_PRODUCTION_URL), then localhost for local development.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SERVER_URL
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
  const raw = explicit || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
  return raw.replace(/\/$/, '')
}
