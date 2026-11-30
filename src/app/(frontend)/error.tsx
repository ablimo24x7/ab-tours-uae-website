'use client'

import Link from 'next/link'
import React, { useEffect } from 'react'

export default function FrontendError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[FrontendError]', { digest: error.digest || 'unknown' })
  }, [error.digest])

  return (
    <section className="pad">
      <div className="wrap" style={{ maxWidth: '640px', paddingTop: '60px' }}>
        <span className="eyebrow">Something went wrong</span>
        <h1>We couldn’t load this page</h1>
        <p style={{ color: 'var(--muted)', margin: '16px 0 28px' }}>
          Please try again, or return to the homepage.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-green" onClick={() => reset()}>
            Try again
          </button>
          <Link className="btn btn-line" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  )
}
