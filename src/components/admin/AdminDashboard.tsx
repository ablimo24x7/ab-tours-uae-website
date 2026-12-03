import Link from 'next/link'
import type { CollectionSlug, Payload, SanitizedPermissions, TypedUser } from 'payload'
import React from 'react'

interface AdminDashboardProps {
  payload: Payload
  user?: TypedUser | null
  permissions?: SanitizedPermissions | null
}

interface ContentCollectionMeta {
  slug: CollectionSlug
  typeLabel: string
  titleField: 'title' | 'name'
}

const CONTENT_COLLECTIONS: ContentCollectionMeta[] = [
  { slug: 'pages', typeLabel: 'Page', titleField: 'title' },
  { slug: 'dayTrips', typeLabel: 'Day trip', titleField: 'title' },
  { slug: 'packages', typeLabel: 'UAE package', titleField: 'title' },
  { slug: 'activities', typeLabel: 'Activity', titleField: 'title' },
  { slug: 'tickets', typeLabel: 'Ticket', titleField: 'name' },
  { slug: 'destinations', typeLabel: 'Destination', titleField: 'name' },
]

function getDubaiGreeting(): string {
  const hourStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dubai',
    hour: 'numeric',
    hour12: false,
  }).format(new Date())
  const hour = Number(hourStr)
  if (hour >= 5 && hour < 12) return 'Good morning'
  if (hour >= 12 && hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function getFirstName(user?: TypedUser | null): string {
  if (!user || typeof user !== 'object') return 'there'
  if ('name' in user && typeof user.name === 'string' && user.name.trim()) {
    return user.name.trim().split(/\s+/)[0]
  }
  if ('email' in user && typeof user.email === 'string' && user.email.trim()) {
    return user.email.split('@')[0]
  }
  return 'there'
}

function formatRelativeTime(iso: string | null | undefined, nowMs: number): string {
  if (!iso) return 'updated recently'
  const diffMs = nowMs - new Date(iso).getTime()
  if (!Number.isFinite(diffMs) || diffMs < 60_000) return 'updated just now'
  const mins = Math.floor(diffMs / 60_000)
  if (mins < 60) return `updated ${mins} ${mins === 1 ? 'minute' : 'minutes'} ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `updated ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `updated ${days} ${days === 1 ? 'day' : 'days'} ago`
  const months = Math.floor(days / 30)
  return `updated ${months} ${months === 1 ? 'month' : 'months'} ago`
}

interface StatCardDef {
  slug: CollectionSlug
  label: string
  href: string
  publishedOnly?: boolean
  icon: React.ReactNode
}

const STAT_CARDS: StatCardDef[] = [
  {
    slug: 'pages',
    label: 'Published pages',
    href: '/admin/collections/pages',
    publishedOnly: true,
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
      </svg>
    ),
  },
  {
    slug: 'dayTrips',
    label: 'Day trips',
    href: '/admin/collections/dayTrips',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  {
    slug: 'packages',
    label: 'UAE packages',
    href: '/admin/collections/packages',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    slug: 'activities',
    label: 'Activities',
    href: '/admin/collections/activities',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    slug: 'tickets',
    label: 'Attraction tickets',
    href: '/admin/collections/tickets',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </svg>
    ),
  },
  {
    slug: 'destinations',
    label: 'International destinations',
    href: '/admin/collections/destinations',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
]

interface RecentDocRow {
  id: number | string
  collection: CollectionSlug
  typeLabel: string
  title: string
  updatedAt: string
}

async function safeCount(
  payload: Payload,
  user: TypedUser | null | undefined,
  collection: CollectionSlug,
  where?: Record<string, unknown>,
): Promise<number | null> {
  try {
    const res = await payload.count({
      collection,
      where: where as never,
      overrideAccess: false,
      user: user ?? undefined,
    })
    return res.totalDocs
  } catch {
    return null
  }
}

async function safeFindRecent(
  payload: Payload,
  user: TypedUser | null | undefined,
  meta: ContentCollectionMeta,
  draftsOnly: boolean,
): Promise<RecentDocRow[]> {
  try {
    const res = await payload.find({
      collection: meta.slug,
      draft: true,
      where: draftsOnly ? ({ _status: { equals: 'draft' } } as never) : undefined,
      sort: '-updatedAt',
      limit: 4,
      depth: 0,
      select: {
        [meta.titleField]: true,
        slug: true,
        updatedAt: true,
      } as never,
      overrideAccess: false,
      user: user ?? undefined,
    })
    return res.docs.map((doc) => {
      const record = doc as unknown as Record<string, unknown>
      const docId =
        typeof record.id === 'string' || typeof record.id === 'number' ? record.id : ''
      const rawTitle =
        (typeof record[meta.titleField] === 'string' && (record[meta.titleField] as string)) ||
        (typeof record.slug === 'string' && record.slug) ||
        `${meta.typeLabel} #${docId}`
      return {
        id: docId,
        collection: meta.slug,
        typeLabel: meta.typeLabel,
        title: rawTitle,
        updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : '',
      }
    })
  } catch {
    return []
  }
}

function canReadCollection(permissions: SanitizedPermissions | null | undefined, slug: string): boolean {
  return Boolean(permissions?.collections?.[slug]?.read)
}

function canCreateCollection(permissions: SanitizedPermissions | null | undefined, slug: string): boolean {
  return Boolean(permissions?.collections?.[slug]?.create)
}

function canReadGlobal(permissions: SanitizedPermissions | null | undefined, slug: string): boolean {
  return Boolean(permissions?.globals?.[slug]?.read)
}

async function loadDashboardData(props: AdminDashboardProps) {
  const { payload, user, permissions } = props

  const nowMs = Date.now()
  const greeting = getDubaiGreeting()
  const firstName = getFirstName(user)

  const sevenDaysAgo = new Date(nowMs - 7 * 24 * 60 * 60 * 1000).toISOString()
  const canViewEnquiries = canReadCollection(permissions, 'enquiries')

  const allowedStatCards = STAT_CARDS.filter((c) => canReadCollection(permissions, c.slug))
  const allowedContentCollections = CONTENT_COLLECTIONS.filter((c) =>
    canReadCollection(permissions, c.slug),
  )

  const [newEnquiriesCount, statCounts, draftLists, recentLists] = await Promise.all([
    canViewEnquiries
      ? safeCount(payload, user, 'enquiries', {
          createdAt: { greater_than_equal: sevenDaysAgo },
        })
      : Promise.resolve(null),
    Promise.all(
      allowedStatCards.map((c) =>
        safeCount(
          payload,
          user,
          c.slug,
          c.publishedOnly ? { _status: { equals: 'published' } } : undefined,
        ),
      ),
    ),
    Promise.all(
      allowedContentCollections.map((meta) => safeFindRecent(payload, user, meta, true)),
    ),
    Promise.all(
      allowedContentCollections.map((meta) => safeFindRecent(payload, user, meta, false)),
    ),
  ])

  const statsWithCounts = allowedStatCards
    .map((card, i) => ({ ...card, count: statCounts[i] }))
    .filter((card): card is StatCardDef & { count: number } => typeof card.count === 'number')

  const waitingForReview = draftLists
    .flat()
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 8)
    .map((item) => ({ ...item, relativeTime: formatRelativeTime(item.updatedAt, nowMs) }))

  const recentlyEdited = recentLists
    .flat()
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 8)
    .map((item) => ({ ...item, relativeTime: formatRelativeTime(item.updatedAt, nowMs) }))

  const quickActions = [
    { label: 'New page', href: '/admin/collections/pages/create', show: canCreateCollection(permissions, 'pages') },
    { label: 'New day trip', href: '/admin/collections/dayTrips/create', show: canCreateCollection(permissions, 'dayTrips') },
    { label: 'New package', href: '/admin/collections/packages/create', show: canCreateCollection(permissions, 'packages') },
    { label: 'Upload media', href: '/admin/collections/media/create', show: canCreateCollection(permissions, 'media') },
    { label: 'Site settings', href: '/admin/globals/site-settings', show: canReadGlobal(permissions, 'site-settings') },
  ].filter((a) => a.show)

  const enquiriesFilterHref = `/admin/collections/enquiries?${new URLSearchParams({
    'where[createdAt][greater_than_equal]': sevenDaysAgo,
  }).toString()}`

  return {
    greeting,
    firstName,
    canViewEnquiries,
    newEnquiriesCount,
    enquiriesFilterHref,
    statsWithCounts,
    waitingForReview,
    recentlyEdited,
    quickActions,
  }
}

export async function AdminDashboard(props: AdminDashboardProps) {
  const {
    greeting,
    firstName,
    canViewEnquiries,
    newEnquiriesCount,
    enquiriesFilterHref,
    statsWithCounts,
    waitingForReview,
    recentlyEdited,
    quickActions,
  } = await loadDashboardData(props)

  return (
    <section className="ab-dash" aria-label="AB Tours Dashboard">
      <header className="ab-dash__greeting">
        <h1 className="ab-dash__title">
          {greeting}, {firstName}
        </h1>
        <p className="ab-dash__subtitle">
          Here&apos;s what&apos;s happening on the AB Tours website.
        </p>
      </header>

      {canViewEnquiries && typeof newEnquiriesCount === 'number' && (
        <div className="ab-dash__banner">
          <div className="ab-dash__banner-content">
            <span className="ab-dash__banner-eyebrow">Last 7 days</span>
            <h2 className="ab-dash__banner-title">New enquiries</h2>
            <p className="ab-dash__banner-count">
              <strong>{newEnquiriesCount}</strong>{' '}
              {newEnquiriesCount === 1 ? 'enquiry received' : 'enquiries received'}
            </p>
          </div>
          <div className="ab-dash__banner-actions">
            <Link href={enquiriesFilterHref} className="ab-dash__banner-btn">
              View enquiries
            </Link>
          </div>
          <div className="ab-dash__banner-shape" aria-hidden="true" />
        </div>
      )}

      {statsWithCounts.length > 0 && (
        <div className="ab-dash__stats" role="list" aria-label="Content counts">
          {statsWithCounts.map((stat) => (
            <Link key={stat.slug} href={stat.href} className="ab-dash__stat" role="listitem">
              <span className="ab-dash__stat-icon">{stat.icon}</span>
              <span className="ab-dash__stat-value">{stat.count}</span>
              <span className="ab-dash__stat-label">{stat.label}</span>
            </Link>
          ))}
        </div>
      )}

      <div className="ab-dash__columns">
        <div className="ab-dash__list-card">
          <div className="ab-dash__list-head">
            <h2>Waiting for review</h2>
            <span className="ab-dash__list-sub">Latest drafts</span>
          </div>
          {waitingForReview.length === 0 ? (
            <p className="ab-dash__empty">No drafts waiting for review.</p>
          ) : (
            <ul className="ab-dash__list">
              {waitingForReview.map((item) => (
                <li key={`${item.collection}-${item.id}`} className="ab-dash__list-item">
                  <Link
                    href={`/admin/collections/${item.collection}/${item.id}`}
                    className="ab-dash__list-link"
                  >
                    <span className="ab-dash__list-main">
                      <span className="ab-dash__list-title">{item.title}</span>
                      <span className="ab-dash__list-time">
                        {item.relativeTime}
                      </span>
                    </span>
                    <span className="ab-dash__type-pill">{item.typeLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="ab-dash__list-card">
          <div className="ab-dash__list-head">
            <h2>Recently edited</h2>
            <span className="ab-dash__list-sub">Across content</span>
          </div>
          {recentlyEdited.length === 0 ? (
            <p className="ab-dash__empty">No recent edits yet.</p>
          ) : (
            <ul className="ab-dash__list">
              {recentlyEdited.map((item) => (
                <li key={`${item.collection}-${item.id}`} className="ab-dash__list-item">
                  <Link
                    href={`/admin/collections/${item.collection}/${item.id}`}
                    className="ab-dash__list-link"
                  >
                    <span className="ab-dash__list-main">
                      <span className="ab-dash__list-title">{item.title}</span>
                      <span className="ab-dash__list-time">
                        {item.relativeTime}
                      </span>
                    </span>
                    <span className="ab-dash__type-pill">{item.typeLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {quickActions.length > 0 && (
        <div className="ab-dash__quick" aria-label="Quick actions">
          <span className="ab-dash__quick-label">Quick actions</span>
          <div className="ab-dash__quick-list">
            {quickActions.map((act) => (
              <Link key={act.href} href={act.href} className="ab-dash__quick-btn">
                {act.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
