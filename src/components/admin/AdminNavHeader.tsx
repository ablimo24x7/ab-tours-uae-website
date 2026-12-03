import Link from 'next/link'
import React from 'react'
import { AdminFonts } from './AdminFonts'

export function AdminNavHeader() {
  return (
    <>
      <AdminFonts />
      <div className="ab-nav-brand">
        <Link href="/admin" className="ab-nav-brand__link" aria-label="AB Tours UAE Dashboard">
          <span className="ab-nav-brand__badge" aria-hidden="true">
            AB
          </span>
          <span className="ab-nav-brand__text">
            <span className="ab-nav-brand__wordmark">
              AB.<strong>TOURS</strong>
            </span>
            <span className="ab-nav-brand__sub">UAE · CMS</span>
          </span>
        </Link>
      </div>
    </>
  )
}
