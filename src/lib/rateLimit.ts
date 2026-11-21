import type { Payload } from 'payload'

interface PgPoolLike {
  query: (sql: string, params?: unknown[]) => Promise<{ rows: Array<Record<string, unknown>> }>
}

const MAX_SUBMISSIONS = 5
const WINDOW_MINUTES = 10

export async function checkEnquiryRateLimit(
  payload: Payload,
  ip: string,
): Promise<{ allowed: boolean }> {
  const db = payload.db as unknown as { pool?: PgPoolLike }
  const pool = db?.pool
  if (!pool || typeof pool.query !== 'function') {
    return { allowed: true }
  }

  await pool.query(
    `CREATE TABLE IF NOT EXISTS enquiry_rate_limits (
      id SERIAL PRIMARY KEY,
      ip TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
  )

  await pool.query(
    `DELETE FROM enquiry_rate_limits WHERE created_at < NOW() - INTERVAL '${WINDOW_MINUTES} minutes'`,
  )

  const countRes = await pool.query(
    `SELECT COUNT(*)::int AS cnt FROM enquiry_rate_limits WHERE ip = $1 AND created_at >= NOW() - INTERVAL '${WINDOW_MINUTES} minutes'`,
    [ip],
  )

  const count = Number(countRes.rows[0]?.cnt ?? 0)
  if (count >= MAX_SUBMISSIONS) {
    return { allowed: false }
  }

  await pool.query(`INSERT INTO enquiry_rate_limits (ip) VALUES ($1)`, [ip])
  return { allowed: true }
}
