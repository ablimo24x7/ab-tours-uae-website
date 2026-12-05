import type { PartnerItem } from '../types'

export const homepagePartnerNames: string[] = [
  'Global Passenger Network (GPN)',
  'Global DMC Alliance (GDA)',
  'Dubai Travel & Tour Agents Group (DTTAG)',
  'Tabby',
  'Tamara',
  'Marhaba Dubai',
  'Salam M&G Abu Dhabi',
]

export const partners: PartnerItem[] = [
  ...homepagePartnerNames.map((name, i) => ({
    id: `hp-partner-${i + 1}`,
    name,
    category: 'Other' as const,
    showOnHomepage: true,
  })),
  ...[
    'Asiana Hotels Dubai',
    'Avani Hotels & Resorts',
    'Carlton Downtown Dubai',
    'Carlton Dubai Creek',
    'KPHD',
    'CityMax Hotels',
  ].map((name, i) => ({
    id: `hotels-${i + 1}`,
    name,
    category: 'Hotels & resorts' as const,
    showOnHomepage: false,
  })),
  ...[
    'DMG',
    'Dubai Parks & Resorts',
    'Dubai Safari',
    'Global Village',
    'IMG Worlds of Adventure',
    'Ski Dubai',
  ].map((name, i) => ({
    id: `attractions-${i + 1}`,
    name,
    category: 'Attractions' as const,
    showOnHomepage: false,
  })),
  ...[
    'Aroya Cruise',
    'Dream Cruises',
    'Costa Cruises',
    'MSC Cruises',
    'Norwegian Cruise Line (NCL)',
    'Royal Caribbean',
  ].map((name, i) => ({
    id: `airlines-${i + 1}`,
    name,
    category: 'Airlines & cruise lines' as const,
    showOnHomepage: false,
  })),
]

export const homepagePartnerPlaceholders = homepagePartnerNames.map((label, i) => ({
  id: `hp-${i + 1}`,
  label,
}))
