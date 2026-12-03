'use client'

import { useAuth } from '@payloadcms/ui'
import React from 'react'

function getInitials(name?: string | null, email?: string | null): string {
  const source = (name || '').trim()
  if (source) {
    const parts = source.split(/\s+/).filter(Boolean)
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    }
    return source.slice(0, 2).toUpperCase()
  }
  const e = (email || 'AB').trim()
  return e.slice(0, 2).toUpperCase()
}

export function AdminAvatar() {
  const { user } = useAuth()
  const name =
    (user && typeof user === 'object' && 'name' in user && typeof user.name === 'string'
      ? user.name
      : null) ||
    (user && typeof user === 'object' && 'email' in user && typeof user.email === 'string'
      ? user.email.split('@')[0]
      : 'Account')
  const email =
    user && typeof user === 'object' && 'email' in user && typeof user.email === 'string'
      ? user.email
      : null
  const initials = getInitials(name, email)

  return (
    <span className="ab-admin-avatar">
      <span className="ab-admin-avatar__name">{name}</span>
      <span className="ab-admin-avatar__circle" aria-hidden="true">
        {initials}
      </span>
    </span>
  )
}
