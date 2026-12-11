import type {
  FilterGroup,
  FilterOption,
  FilterableItemMeta,
} from '@/components/FilterableListing'
import { toFilterValue } from '@/lib/filterValue'
import type {
  ActivityItem,
  DayTripItem,
  DestinationItem,
  PackageItem,
  PriceInfo,
  TicketItem,
} from '@/content/types'

function getPriceAmount(price?: PriceInfo): number | null {
  return price?.priceType === 'from_aed' && typeof price.amountAED === 'number'
    ? price.amountAED
    : null
}

function uniqueOptions(entries: Array<{ value: string; label: string } | null | undefined>): FilterOption[] {
  const map = new Map<string, string>()
  for (const e of entries) {
    if (!e || !e.value || !e.label) continue
    if (!map.has(e.value)) map.set(e.value, e.label)
  }
  return Array.from(map.entries()).map(([value, label]) => ({ value, label }))
}

export function buildActivityFilters(items: ActivityItem[]): {
  groups: FilterGroup[]
  meta: FilterableItemMeta[]
} {
  const groups: FilterGroup[] = [
    {
      key: 'emirate',
      label: 'Emirate',
      options: uniqueOptions(
        items.map((a) => (a.emirate ? { value: toFilterValue(a.emirate), label: a.emirateName || a.emirate } : null)),
      ),
    },
    {
      key: 'category',
      label: 'Category',
      options: uniqueOptions(
        items.map((a) => (a.category ? { value: toFilterValue(a.category), label: a.category } : null)),
      ),
    },
  ]
  const meta: FilterableItemMeta[] = items.map((a) => ({
    id: a.slug,
    title: a.title,
    description: a.shortDescription,
    priceAmount: getPriceAmount(a.price),
    values: {
      emirate: a.emirate ? toFilterValue(a.emirate) : '',
      category: a.category ? toFilterValue(a.category) : '',
    },
  }))
  return { groups, meta }
}

export function buildDayTripFilters(items: DayTripItem[]): {
  groups: FilterGroup[]
  meta: FilterableItemMeta[]
} {
  const groups: FilterGroup[] = [
    {
      key: 'emirate',
      label: 'Emirate',
      options: uniqueOptions(
        items.map((t) => (t.emirate ? { value: toFilterValue(t.emirate), label: t.emirateName || t.emirate } : null)),
      ),
    },
  ]
  const meta: FilterableItemMeta[] = items.map((t) => ({
    id: t.slug,
    title: t.title,
    description: t.shortDescription,
    priceAmount: getPriceAmount(t.price),
    values: {
      emirate: t.emirate ? toFilterValue(t.emirate) : '',
    },
  }))
  return { groups, meta }
}

export function buildTicketFilters(items: TicketItem[]): {
  groups: FilterGroup[]
  meta: FilterableItemMeta[]
} {
  const groups: FilterGroup[] = [
    {
      key: 'emirate',
      label: 'Emirate',
      options: uniqueOptions(
        items.map((t) =>
          t.emirate
            ? { value: toFilterValue(t.emirateSlug || t.emirate), label: t.emirate }
            : null,
        ),
      ),
    },
  ]
  const meta: FilterableItemMeta[] = items.map((t) => ({
    id: t.slug,
    title: t.title,
    description: '',
    priceAmount: getPriceAmount(t.price),
    values: {
      emirate: t.emirate ? toFilterValue(t.emirateSlug || t.emirate) : '',
    },
  }))
  return { groups, meta }
}

function packageLengthBucket(days: number): { value: string; label: string } {
  if (days <= 3) return { value: '1-3', label: '1–3 days' }
  if (days <= 6) return { value: '4-6', label: '4–6 days' }
  return { value: '7+', label: '7+ days' }
}

export function buildPackageFilters(items: PackageItem[]): {
  groups: FilterGroup[]
  meta: FilterableItemMeta[]
} {
  const lengthOrder = ['1-3', '4-6', '7+']
  const lengthLabels: Record<string, string> = {
    '1-3': '1–3 days',
    '4-6': '4–6 days',
    '7+': '7+ days',
  }
  const presentLengths = new Set(items.map((p) => packageLengthBucket(p.days).value))
  const groups: FilterGroup[] = [
    {
      key: 'emirate',
      label: 'Emirate',
      options: uniqueOptions(
        items.flatMap((p) => p.route.map((r) => ({ value: toFilterValue(r), label: r }))),
      ),
    },
    {
      key: 'style',
      label: 'Style',
      options: uniqueOptions(
        items.map((p) => (p.style ? { value: toFilterValue(p.style), label: p.style } : null)),
      ),
    },
    {
      key: 'length',
      label: 'Length',
      options: lengthOrder
        .filter((v) => presentLengths.has(v))
        .map((v) => ({ value: v, label: lengthLabels[v] })),
    },
  ]
  const meta: FilterableItemMeta[] = items.map((p) => ({
    id: p.slug,
    title: p.title,
    description: p.intro,
    priceAmount: getPriceAmount(p.price),
    values: {
      emirate: p.route.map(toFilterValue),
      style: p.style ? toFilterValue(p.style) : '',
      length: packageLengthBucket(p.days).value,
    },
  }))
  return { groups, meta }
}

export function buildDestinationFilters(items: DestinationItem[]): {
  groups: FilterGroup[]
  meta: FilterableItemMeta[]
} {
  const groups: FilterGroup[] = [
    {
      key: 'region',
      label: 'Region',
      options: uniqueOptions(
        items.map((d) => (d.region ? { value: toFilterValue(d.region), label: d.region } : null)),
      ),
    },
    {
      key: 'length',
      label: 'Length',
      options: uniqueOptions(
        items.map((d) =>
          d.tripLength ? { value: toFilterValue(d.tripLength), label: d.tripLength } : null,
        ),
      ),
    },
    {
      key: 'season',
      label: 'Best season',
      options: uniqueOptions(
        items.map((d) =>
          d.bestSeason ? { value: toFilterValue(d.bestSeason), label: d.bestSeason } : null,
        ),
      ),
    },
  ]
  const meta: FilterableItemMeta[] = items.map((d) => ({
    id: d.slug,
    title: d.name,
    description: d.shortDescription,
    priceAmount: getPriceAmount(d.price),
    values: {
      region: d.region ? toFilterValue(d.region) : '',
      length: d.tripLength ? toFilterValue(d.tripLength) : '',
      season: d.bestSeason ? toFilterValue(d.bestSeason) : '',
    },
  }))
  return { groups, meta }
}
