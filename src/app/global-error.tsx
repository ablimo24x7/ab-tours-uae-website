'use client'

import React from 'react'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '64px 24px', color: '#1C2440', background: '#F5EFE6' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '32px', marginBottom: '12px' }}>Something went wrong</h1>
          <p style={{ color: '#6A6F7E', marginBottom: '24px' }}>
            An unexpected error occurred. Please try again.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: '#14804A',
              color: '#fff',
              border: 'none',
              borderRadius: '999px',
              padding: '12px 24px',
              fontSize: '15px',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
