'use client'

import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { toFilterValue } from '@/lib/filterValue'

export { toFilterValue }

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'name-asc'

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
  title?: string
  description?: string
  priceAmount?: number | null
  values: Record<string, string | string[]>
}

interface FilterableListingProps {
  groups: FilterGroup[]
  items: FilterableItemMeta[]
  showFilters?: boolean
  layout?: 'cards' | 'rows'
  children: React.ReactNode
}

const PAGE_SIZE = 12

const emptySubscribe = () => () => {}

const VALID_SORTS = new Set<SortOption>([
  'recommended',
  'price-asc',
  'price-desc',
  'name-asc',
])

interface UrlFilterState {
  filters: Record<string, string>
  q: string
  sort: SortOption
}

function readUrlState(activeGroups: FilterGroup[]): UrlFilterState {
  if (typeof window === 'undefined') {
    return { filters: {}, q: '', sort: 'recommended' }
  }
  const params = new URLSearchParams(window.location.search)
  const filters: Record<string, string> = {}
  for (const grp of activeGroups) {
    const raw = params.get(grp.key)
    if (raw) {
      const norm = toFilterValue(raw)
      if (grp.options.some((o) => o.value === norm)) {
        filters[grp.key] = norm
      }
    }
  }
  const q = params.get('q') || ''
  const rawSort = params.get('sort') as SortOption | null
  const sort: SortOption = rawSort && VALID_SORTS.has(rawSort) ? rawSort : 'recommended'
  return { filters, q, sort }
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
  const baseId = useId()
  const [userFilters, setUserFilters] = useState<Record<string, string> | null>(null)
  const [userQuery, setUserQuery] = useState<string | null>(null)
  const [userSort, setUserSort] = useState<SortOption | null>(null)
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE)
  const listRef = useRef<HTMLDivElement>(null)
  const originalOrderRef = useRef<HTMLElement[] | null>(null)

  const activeGroups = useMemo(
    () => groups.filter((g) => g.options.length > 0),
    [groups],
  )
  const shouldShowBar = showFilters && items.length > 1

  const urlState = useMemo(
    () => (mounted ? readUrlState(activeGroups) : { filters: {}, q: '', sort: 'recommended' as SortOption }),
    [mounted, activeGroups],
  )

  const filters = userFilters ?? urlState.filters
  const query = userQuery ?? urlState.q
  const sort = userSort ?? urlState.sort

  const matchResults = useMemo(() => {
    const qNorm = query.trim().toLowerCase()
    return items.map((item) => {
      if (qNorm) {
        const hay = `${item.title || ''} ${item.description || ''}`.toLowerCase()
        if (!hay.includes(qNorm)) return false
      }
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
  }, [items, activeGroups, filters, query])

  const sortedIndices = useMemo(() => {
    const indices = items.map((_, i) => i)
    if (sort === 'recommended') return indices
    return [...indices].sort((aIdx, bIdx) => {
      const a = items[aIdx]
      const b = items[bIdx]
      if (sort === 'name-asc') {
        return (a.title || a.id).localeCompare(b.title || b.id)
      }
      const aPrice = a.priceAmount
      const bPrice = b.priceAmount
      const aHas = typeof aPrice === 'number'
      const bHas = typeof bPrice === 'number'
      if (!aHas && !bHas) return aIdx - bIdx
      if (!aHas) return 1
      if (!bHas) return -1
      return sort === 'price-asc' ? aPrice - bPrice : bPrice - aPrice
    })
  }, [items, sort])

  const matchingCount = useMemo(
    () => matchResults.filter(Boolean).length,
    [matchResults],
  )
  const shownCount = shouldShowBar
    ? Math.min(matchingCount, visibleLimit)
    : items.length

  useEffect(() => {
    if (!mounted || !listRef.current) return
    const listEl = listRef.current
    if (!originalOrderRef.current || originalOrderRef.current.length !== listEl.children.length) {
      originalOrderRef.current = Array.from(listEl.children) as HTMLElement[]
    }
    const baseEls = originalOrderRef.current

    if (!shouldShowBar) {
      for (const el of baseEls) {
        el.removeAttribute('hidden')
      }
      return
    }

    let shown = 0
    for (const origIdx of sortedIndices) {
      const el = baseEls[origIdx]
      if (!el) continue
      listEl.appendChild(el)
      const matches = matchResults[origIdx] ?? true
      if (matches && shown < visibleLimit) {
        el.removeAttribute('hidden')
        el.classList.add('in')
        shown += 1
      } else {
        el.setAttribute('hidden', '')
      }
    }
  }, [mounted, shouldShowBar, sortedIndices, matchResults, visibleLimit])

  const syncUrl = useCallback(
    (nextFilters: Record<string, string>, nextQ: string, nextSort: SortOption) => {
      const url = new URL(window.location.href)
      for (const grp of activeGroups) {
        url.searchParams.delete(grp.key)
      }
      for (const [k, v] of Object.entries(nextFilters)) {
        if (v) url.searchParams.set(k, v)
      }
      if (nextQ.trim()) {
        url.searchParams.set('q', nextQ.trim())
      } else {
        url.searchParams.delete('q')
      }
      if (nextSort && nextSort !== 'recommended') {
        url.searchParams.set('sort', nextSort)
      } else {
        url.searchParams.delete('sort')
      }
      const qs = url.searchParams.toString()
      const nextPath = `${url.pathname}${qs ? `?${qs}` : ''}${url.hash}`
      window.history.replaceState(null, '', nextPath)
    },
    [activeGroups],
  )

  const handleSelect = (groupKey: string, value: string) => {
    const next = { ...filters, [groupKey]: value }
    if (!value) delete next[groupKey]
    setUserFilters(next)
    setVisibleLimit(PAGE_SIZE)
    syncUrl(next, query, sort)
  }

  const handleQueryChange = (value: string) => {
    setUserQuery(value)
    setVisibleLimit(PAGE_SIZE)
    syncUrl(filters, value, sort)
  }

  const handleSortChange = (value: SortOption) => {
    setUserSort(value)
    setVisibleLimit(PAGE_SIZE)
    syncUrl(filters, query, value)
  }

  const clearFilters = () => {
    setUserFilters({})
    setUserQuery('')
    setUserSort('recommended')
    setVisibleLimit(PAGE_SIZE)
    syncUrl({}, '', 'recommended')
  }

  const hasActiveControls =
    query.trim().length > 0 ||
    sort !== 'recommended' ||
    Object.values(filters).some(Boolean)

  return (
    <>
      {mounted && shouldShowBar ? (
        <div className="filter-bar" role="region" aria-label="Search, filter and sort">
          <div className="filter-toolbar">
            <div className="filter-control filter-search">
              <label className="filter-label" htmlFor={`${baseId}-search`}>
                Search
              </label>
              <input
                id={`${baseId}-search`}
                type="search"
                value={query}
                placeholder="Search by name…"
                onChange={(e) => handleQueryChange(e.target.value)}
              />
            </div>

            {activeGroups.map((grp) => {
              const selectId = `${baseId}-facet-${grp.key}`
              const current = filters[grp.key] || ''
              return (
                <div key={grp.key} className="filter-control">
                  <label className="filter-label" htmlFor={selectId}>
                    {grp.label}
                  </label>
                  <select
                    id={selectId}
                    value={current}
                    onChange={(e) => handleSelect(grp.key, e.target.value)}
                  >
                    <option value="">All</option>
                    {grp.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )
            })}

            <div className="filter-control">
              <label className="filter-label" htmlFor={`${baseId}-sort`}>
                Sort
              </label>
              <select
                id={`${baseId}-sort`}
                value={sort}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name-asc">Name A–Z</option>
              </select>
            </div>
          </div>

          <div className="filter-meta-row">
            <p className="filter-count" aria-live="polite">
              Showing {shownCount} of {matchingCount}
            </p>
            {hasActiveControls ? (
              <button type="button" className="link" onClick={clearFilters}>
                Clear filters
              </button>
            ) : null}
          </div>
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
