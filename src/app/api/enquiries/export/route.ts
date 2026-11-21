import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload, type Where } from 'payload'
import { type AuthUser, hasRole } from '@/access/roles'

function csvEscape(val: unknown): string {
  let s = val === null || val === undefined ? '' : String(val)
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`
  }
  if (s.includes('"') || s.includes(',') || s.includes('\n') || s.includes('\r')) {
    return `"${s.replace(/"/g, '""')}"`
  }
  return s
}

export async function GET(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })

  if (!hasRole(user as AuthUser | null, 'admin')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const route = searchParams.get('route')
  const from = searchParams.get('from')
  const to = searchParams.get('to')

  const conditions: Where[] = []
  if (status) conditions.push({ status: { equals: status } })
  if (route) conditions.push({ route: { equals: route } })
  if (from) conditions.push({ createdAt: { greater_than_equal: from } })
  if (to) conditions.push({ createdAt: { less_than_equal: to } })

  const where: Where | undefined =
    conditions.length > 0 ? { and: conditions } : undefined

  const res = await payload.find({
    collection: 'enquiries',
    where,
    sort: '-createdAt',
    limit: 5000,
    depth: 1,
    overrideAccess: true,
  })

  const headers = [
    'ID',
    'Date',
    'Type',
    'Route',
    'Status',
    'Interested In',
    'Name',
    'Email',
    'Phone',
    'Source Page',
    'Travel Dates',
    'Nights',
    'Adults',
    'Children',
    'Where To',
    'Budget',
    'Company',
    'Country',
    'UTM Source',
    'UTM Medium',
    'UTM Campaign',
  ]

  const rows = res.docs.map((doc) => [
    doc.id,
    doc.createdAt,
    doc.type,
    doc.route,
    doc.status,
    doc.interestedIn,
    doc.submitterName,
    doc.submitterEmail,
    doc.submitterPhone,
    doc.sourcePage,
    doc.travelDates,
    doc.nights,
    doc.adults,
    doc.children,
    doc.whereTo,
    doc.budget,
    doc.company,
    doc.country,
    doc.utmSource,
    doc.utmMedium,
    doc.utmCampaign,
  ])

  const csv = [
    headers.map(csvEscape).join(','),
    ...rows.map((r) => r.map(csvEscape).join(',')),
  ].join('\r\n')

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="enquiries.csv"',
    },
  })
}
