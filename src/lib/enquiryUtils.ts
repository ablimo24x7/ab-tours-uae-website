import { z } from 'zod'

export type EnquiryType =
  | 'quote_panel'
  | 'request_a_quote'
  | 'consultation'
  | 'partner'
  | 'enquiry_band'

export type EnquiryRoute = 'leisure' | 'outbound' | 'b2b'

const baseFields = {
  website: z.string().max(0).optional().default(''),
  loadedAt: z.number().finite(),
  sourcePage: z.string().max(500).optional().default('/'),
  utmSource: z.string().max(200).optional().default(''),
  utmMedium: z.string().max(200).optional().default(''),
  utmCampaign: z.string().max(200).optional().default(''),
}

export const quotePanelSchema = z.object({
  type: z.literal('quote_panel'),
  ...baseFields,
  interestedIn: z.string().max(300).optional().default(''),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(60).optional().default(''),
  travelDates: z.string().max(200).optional().default(''),
  adults: z.number().int().min(1).max(100).optional().default(2),
  children: z.number().int().min(0).max(100).optional().default(0),
  message: z.string().max(4000).optional().default(''),
})

export const requestAQuoteSchema = z.object({
  type: z.literal('request_a_quote'),
  ...baseFields,
  selectedOptions: z.array(z.string().max(200)).optional().default([]),
  startDate: z.string().max(100).optional().default(''),
  nights: z.number().int().min(1).max(365).optional().default(5),
  adults: z.number().int().min(1).max(100).optional().default(2),
  children: z.number().int().min(0).max(100).optional().default(0),
  whereTo: z.string().max(300).optional().default(''),
  budget: z.string().max(100).optional().default(''),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(60).optional().default(''),
  preferredContact: z.string().max(100).optional().default(''),
  message: z.string().max(4000).optional().default(''),
})

export const consultationSchema = z.object({
  type: z.literal('consultation'),
  ...baseFields,
  consultationTopic: z.string().trim().min(1).max(200),
  consultationMethod: z.string().trim().min(1).max(100),
  preferredDate: z.string().max(100).optional().default(''),
  timeSlot: z.string().max(100).optional().default(''),
  name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(3).max(60),
  email: z.string().trim().email().max(200).optional().or(z.literal('')).default(''),
  message: z.string().max(4000).optional().default(''),
})

export const partnerSchema = z.object({
  type: z.literal('partner'),
  ...baseFields,
  partnerType: z.string().trim().min(1).max(200),
  company: z.string().trim().min(1).max(200),
  country: z.string().trim().min(1).max(150),
  licenceNumber: z.string().max(200).optional().default(''),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(200),
  interestedIn: z.string().max(300).optional().default(''),
  message: z.string().max(4000).optional().default(''),
})

export const enquiryBandSchema = z.object({
  type: z.literal('enquiry_band'),
  ...baseFields,
  name: z.string().trim().min(1).max(200),
  contact: z.string().trim().min(3).max(200),
  travelDates: z.string().max(200).optional().default(''),
  interestedIn: z.string().max(300).optional().default(''),
  travellers: z.string().max(100).optional().default(''),
})

export const enquirySubmissionSchema = z.discriminatedUnion('type', [
  quotePanelSchema,
  requestAQuoteSchema,
  consultationSchema,
  partnerSchema,
  enquiryBandSchema,
])

export type EnquirySubmission = z.infer<typeof enquirySubmissionSchema>

export function determineEnquiryRoute(input: EnquirySubmission): EnquiryRoute {
  if (input.type === 'partner') {
    return 'b2b'
  }
  if (input.type === 'request_a_quote') {
    const opts = input.selectedOptions.map((o) => o.toLowerCase())
    if (opts.some((o) => o.includes('corporate') || o.includes('mice'))) {
      return 'b2b'
    }
    if (opts.some((o) => o.includes('international holiday') || o.includes('cruise'))) {
      return 'outbound'
    }
    return 'leisure'
  }
  if (input.type === 'consultation') {
    const topic = input.consultationTopic.toLowerCase()
    if (topic.includes('corporate') || topic.includes('mice')) {
      return 'b2b'
    }
    if (topic.includes('international holiday') || topic.includes('bespoke itinerary')) {
      return 'outbound'
    }
    return 'leisure'
  }
  const path = (input.sourcePage || '').toLowerCase()
  if (path.startsWith('/b2b-corporate')) return 'b2b'
  if (path.startsWith('/international-holidays')) return 'outbound'
  return 'leisure'
}

export function mapPartnerTypeToClientType(
  partnerType: string,
):
  | 'Individual'
  | 'Travel agency / tour operator'
  | 'Hotel or attraction'
  | 'Corporate client'
  | 'Other supplier' {
  const lower = partnerType.toLowerCase()
  if (lower.includes('agency') || lower.includes('operator')) {
    return 'Travel agency / tour operator'
  }
  if (lower.includes('hotel') || lower.includes('attraction')) {
    return 'Hotel or attraction'
  }
  if (lower.includes('corporate')) {
    return 'Corporate client'
  }
  return 'Other supplier'
}

const TRAVEL_DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatSingleIsoDate(iso: string): string {
  const parts = iso.trim().split('-')
  if (parts.length !== 3) return iso.trim()
  const [y, m, d] = parts.map(Number)
  if (!y || !m || !d) return iso.trim()
  return TRAVEL_DATE_FORMATTER.format(new Date(Date.UTC(y, m - 1, d)))
}

export function formatTravelDates(from: string, to: string): string {
  const f = from.trim()
  const t = to.trim()
  if (f && t) return `${formatSingleIsoDate(f)} – ${formatSingleIsoDate(t)}`
  if (f) return `From ${formatSingleIsoDate(f)}`
  if (t) return `Until ${formatSingleIsoDate(t)}`
  return ''
}
