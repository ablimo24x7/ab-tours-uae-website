'use client'

import { useAuth } from '@payloadcms/ui'
import React from 'react'

export function EnquiryExportButton() {
  const { user } = useAuth()
  if (!user || (user as { role?: string }).role !== 'admin') {
    return null
  }

  const handleExport = () => {
    const params = new URLSearchParams(window.location.search)
    const exportParams = new URLSearchParams()

    const status =
      params.get('where[status][equals]') || params.get('status') || ''
    const route =
      params.get('where[route][equals]') || params.get('route') || ''
    const from =
      params.get('where[createdAt][greater_than_equal]') ||
      params.get('from') ||
      ''
    const to =
      params.get('where[createdAt][less_than_equal]') || params.get('to') || ''

    if (status) exportParams.set('status', status)
    if (route) exportParams.set('route', route)
    if (from) exportParams.set('from', from)
    if (to) exportParams.set('to', to)

    const qs = exportParams.toString()
    const link = document.createElement('a')
    link.href = `/api/enquiries/export${qs ? `?${qs}` : ''}`
    link.download = 'enquiries.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'flex-end' }}>
      <button
        type="button"
        onClick={handleExport}
        className="btn btn--style-secondary btn--size-small"
      >
        Export CSV
      </button>
    </div>
  )
}
