'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

export interface QuickFilterDropdown {
  field: string
  label: string
  operator: 'equals' | 'like'
  options: Array<{ value: string; label: string }>
}

export function CollectionQuickFiltersClient({
  filters,
}: {
  filters: QuickFilterDropdown[]
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  if (filters.length === 0) return null

  const hasAny = filters.some((f) =>
    Boolean(searchParams.get(`where[${f.field}][${f.operator}]`)),
  )

  const handleChange = (
    field: string,
    operator: 'equals' | 'like',
    value: string,
  ) => {
    const params = new URLSearchParams(searchParams.toString())
    const key = `where[${field}][${operator}]`
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete('page')
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname)
  }

  const handleClear = () => {
    const params = new URLSearchParams(searchParams.toString())
    for (const f of filters) {
      params.delete(`where[${f.field}][${f.operator}]`)
    }
    params.delete('page')
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname)
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        gap: '12px',
        marginBottom: '16px',
        padding: '12px 16px',
        background: '#ffffff',
        border: '1px solid var(--ab-border, #dce5f0)',
        borderRadius: '14px',
      }}
    >
      {filters.map((f) => {
        const paramKey = `where[${f.field}][${f.operator}]`
        const current = searchParams.get(paramKey) || ''
        const selectId = `quick-filter-${f.field}`
        return (
          <div
            key={f.field}
            style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '180px' }}
          >
            <label
              htmlFor={selectId}
              style={{
                fontSize: '11.5px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--ab-muted, #6a6f7e)',
              }}
            >
              {f.label}
            </label>
            <select
              id={selectId}
              value={current}
              onChange={(e) => handleChange(f.field, f.operator, e.target.value)}
              style={{
                padding: '7px 10px',
                borderRadius: '10px',
                border: '1px solid #cfdbe8',
                background: '#ffffff',
                fontSize: '13.5px',
                color: 'var(--theme-text, #1c2440)',
              }}
            >
              <option value="">All</option>
              {f.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )
      })}
      {hasAny ? (
        <button
          type="button"
          onClick={handleClear}
          className="btn btn--style-secondary btn--size-small"
          style={{ marginBottom: '1px' }}
        >
          Clear
        </button>
      ) : null}
    </div>
  )
}
