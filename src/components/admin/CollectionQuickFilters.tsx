import type { BeforeListTableServerProps, CollectionSlug, Field } from 'payload'
import React from 'react'
import {
  CollectionQuickFiltersClient,
  type QuickFilterDropdown,
} from './CollectionQuickFiltersClient'

interface FilterSpec {
  field: string
  label: string
  mode: 'select' | 'relationship' | 'mediaType'
}

const COLLECTION_FILTERS: Record<string, FilterSpec[]> = {
  activities: [
    { field: 'emirate', label: 'Emirate', mode: 'relationship' },
    { field: 'category', label: 'Category', mode: 'select' },
  ],
  tickets: [{ field: 'emirate', label: 'Emirate', mode: 'relationship' }],
  dayTrips: [{ field: 'emirate', label: 'Emirate', mode: 'relationship' }],
  packages: [{ field: 'style', label: 'Style', mode: 'select' }],
  destinations: [
    { field: 'holidayStyles', label: 'Holiday style', mode: 'relationship' },
    { field: 'region', label: 'Region', mode: 'select' },
  ],
  faqs: [{ field: 'group', label: 'Group', mode: 'select' }],
  partners: [{ field: 'group', label: 'Group', mode: 'select' }],
  media: [{ field: 'mimeType', label: 'Type', mode: 'mediaType' }],
}

function findFieldRecursive(fields: Field[], name: string): Field | undefined {
  for (const f of fields) {
    if ('name' in f && f.name === name) return f
    if (f.type === 'tabs' && 'tabs' in f) {
      for (const tab of f.tabs) {
        const found = findFieldRecursive(tab.fields, name)
        if (found) return found
      }
    }
    if ('fields' in f && Array.isArray(f.fields)) {
      const found = findFieldRecursive(f.fields, name)
      if (found) return found
    }
  }
  return undefined
}

export async function CollectionQuickFilters({
  collectionSlug,
  collectionConfig,
  payload,
}: BeforeListTableServerProps) {
  const specs = COLLECTION_FILTERS[collectionSlug]
  if (!specs || specs.length === 0) return null

  const dropdowns: QuickFilterDropdown[] = []

  for (const spec of specs) {
    if (spec.mode === 'mediaType') {
      const mimeTypes = Array.isArray(collectionConfig.upload?.mimeTypes)
        ? collectionConfig.upload.mimeTypes
        : []
      const options: Array<{ value: string; label: string }> = []
      if (mimeTypes.some((m) => m.startsWith('image/'))) {
        options.push({ value: 'image/', label: 'Image' })
      }
      if (mimeTypes.some((m) => m.startsWith('video/'))) {
        options.push({ value: 'video/', label: 'Video' })
      }
      if (options.length > 0) {
        dropdowns.push({
          field: spec.field,
          label: spec.label,
          operator: 'like',
          options,
        })
      }
      continue
    }

    const fieldDef = findFieldRecursive(collectionConfig.fields, spec.field)
    if (!fieldDef) continue

    if (spec.mode === 'select' && fieldDef.type === 'select') {
      const options = (fieldDef.options || []).map((opt) =>
        typeof opt === 'string'
          ? { value: opt, label: opt }
          : { value: String(opt.value), label: String(opt.label || opt.value) },
      )
      if (options.length > 0) {
        dropdowns.push({
          field: spec.field,
          label: spec.label,
          operator: 'equals',
          options,
        })
      }
      continue
    }

    if (spec.mode === 'relationship' && fieldDef.type === 'relationship') {
      const rel = Array.isArray(fieldDef.relationTo)
        ? fieldDef.relationTo[0]
        : fieldDef.relationTo
      if (!rel) continue
      const res = await payload.find({
        collection: rel as CollectionSlug,
        limit: 100,
        depth: 0,
        overrideAccess: true,
      })
      const options = res.docs.map((doc) => {
        const d = doc as unknown as {
          id: string | number
          name?: string
          title?: string
        }
        return {
          value: String(d.id),
          label: String(d.name || d.title || d.id),
        }
      })
      if (options.length > 0) {
        dropdowns.push({
          field: spec.field,
          label: spec.label,
          operator: 'equals',
          options,
        })
      }
    }
  }

  if (dropdowns.length === 0) return null
  return <CollectionQuickFiltersClient filters={dropdowns} />
}
