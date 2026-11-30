'use client'

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

export interface FilterOption {
  value: string
  label: string
}

export interface FilterGroup {
  key: string
  label: string
  options: FilterOption[]
}

export interface FilterableItemMeta {
  id: string
  values: Record<string, string | string[]>
}

interface FilterableListingProps {
  groups: FilterGroup[]
  items: FilterableItemMeta[]
  showFilters?: boolean
  layout?: 'cards' | 'rows'
  children: React.ReactNode
}

export function toFilterValue(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9+]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const PAGE_SIZE = 12

const emptySubscribe = () => () => {}

function readUrlFilters(activeGroups: FilterGroup[]): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const initial: Record<string, string> = {}
  for (const grp of activeGroups) {
    const raw = params.get(grp.key)
    if (raw) {
      const norm = toFilterValue(raw)
      if (grp.options.some((o) => o.value === norm)) {
        initial[grp.key] = norm
      }
    }
  }
  return initial
}

export function FilterableListing({
  groups,
  items,
  showFilters = true,
  layout = 'cards',
  children,
}: FilterableListingProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )
  const [userFilters, setUserFilters] = useState<Record<string, string> | null>(null)
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE)
  const listRef = useRef<HTMLDivElement>(null)

  const activeGroups = useMemo(
    () => groups.filter((g) => g.options.length > 0),
    [groups],
  )
  const shouldShowBar = showFilters && items.length > 6 && activeGroups.length > 0

  const filters = useMemo(
    () => userFilters ?? (mounted ? readUrlFilters(activeGroups) : {}),
    [userFilters, mounted, activeGroups],
  )

  const matchResults = useMemo(() => {
    return items.map((item) => {
      for (const grp of activeGroups) {
        const active = filters[grp.key]
        if (!active) continue
        const itemVal = item.values[grp.key]
        if (Array.isArray(itemVal)) {
          if (!itemVal.includes(active)) return false
        } else if (itemVal !== active) {
          return false
        }
      }
      return true
    })
  }, [items, activeGroups, filters])

  const matchingCount = useMemo(
    () => matchResults.filter(Boolean).length,
    [matchResults],
  )
  const shownCount = shouldShowBar
    ? Math.min(matchingCount, visibleLimit)
    : items.length

  useEffect(() => {
    if (!mounted || !listRef.current) return
    const childrenEls = Array.from(listRef.current.children) as HTMLElement[]
    if (!shouldShowBar) {
      for (const el of childrenEls) {
        el.removeAttribute('hidden')
      }
      return
    }
    let shown = 0
    childrenEls.forEach((el, idx) => {
      const matches = matchResults[idx] ?? true
      if (matches && shown < visibleLimit) {
        el.removeAttribute('hidden')
        el.classList.add('in')
        shown += 1
      } else {
        el.setAttribute('hidden', '')
      }
    })
  }, [mounted, shouldShowBar, matchResults, visibleLimit])

  const syncUrl = useCallback((nextFilters: Record<string, string>) => {
    const url = new URL(window.location.href)
    for (const grp of activeGroups) {
      url.searchParams.delete(grp.key)
    }
    for (const [k, v] of Object.entries(nextFilters)) {
      if (v) url.searchParams.set(k, v)
    }
    const qs = url.searchParams.toString()
    const nextPath = `${url.pathname}${qs ? `?${qs}` : ''}${url.hash}`
    window.history.replaceState(null, '', nextPath)
  }, [activeGroups])

  const handleSelect = (groupKey: string, value: string) => {
    const next = { ...filters, [groupKey]: value }
    if (!value) delete next[groupKey]
    setUserFilters(next)
    setVisibleLimit(PAGE_SIZE)
    syncUrl(next)
  }

  const clearFilters = () => {
    setUserFilters({})
    setVisibleLimit(PAGE_SIZE)
    syncUrl({})
  }

  return (
    <>
      {mounted && shouldShowBar ? (
        <div className="filter-bar" role="region" aria-label="Filter items">
          {activeGroups.map((grp) => {
            const current = filters[grp.key] || ''
            return (
              <div key={grp.key} className="filter-row">
                <span className="filter-label">{grp.label}</span>
                <div className="chips" role="group" aria-label={grp.label}>
                  <button
                    type="button"
                    aria-pressed={current === ''}
                    className={current === '' ? 'on' : undefined}
                    onClick={() => handleSelect(grp.key, '')}
                  >
                    All
                  </button>
                  {grp.options.map((opt) => {
                    const isActive = current === opt.value
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={isActive}
                        className={isActive ? 'on' : undefined}
                        onClick={() => handleSelect(grp.key, opt.value)}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
          <p className="filter-count" aria-live="polite">
            Showing {shownCount} of {matchingCount}
          </p>
        </div>
      ) : null}

      {mounted && shouldShowBar && matchingCount === 0 ? (
        <div className="filter-empty">
          <p>Nothing matches these filters</p>
          <button type="button" className="btn btn-line" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : null}

      {items.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No items available yet.</p>
      ) : (
        <div ref={listRef} className={layout === 'cards' ? 'cards' : undefined}>
          {children}
        </div>
      )}

      {mounted && shouldShowBar && matchingCount > visibleLimit ? (
        <div className="filter-more">
          <button
            type="button"
            className="btn btn-line"
            onClick={() => setVisibleLimit((n) => n + PAGE_SIZE)}
          >
            Show more
          </button>
        </div>
      ) : null}
    </>
  )
}
