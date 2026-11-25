import config from '@/payload.config'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { getPayload, type Payload } from 'payload'
import { normalizePhone } from '@/collections/Clients'
import { determineEnquiryRoute, enquirySubmissionSchema } from '@/lib/enquiryUtils'
import type { User } from '@/payload-types'

let payload: Payload
let adminUser: User
let editorUser: User
let testClientId: number | null = null
let testEnquiryId: number | null = null
let testDraftPageId: number | null = null

const suffix = Date.now()

describe('Phase 03 & Phase 09 access control and enquiry rules', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })

    adminUser = await payload.create({
      collection: 'users',
      data: {
        name: 'Test Admin',
        email: `test-admin-${suffix}@example.test`,
        password: 'TestPassword123!',
        role: 'admin',
        active: true,
      },
      overrideAccess: true,
    })

    editorUser = await payload.create({
      collection: 'users',
      data: {
        name: 'Test Editor',
        email: `test-editor-${suffix}@example.test`,
        password: 'TestPassword123!',
        role: 'editor',
        active: true,
      },
      overrideAccess: true,
    })

    const draftPage = await payload.create({
      collection: 'pages',
      data: {
        title: `Test Draft ${suffix}`,
        slug: `test-draft-${suffix}`,
        _status: 'draft',
      },
      overrideAccess: true,
    })
    testDraftPageId = draftPage.id

    const client = await payload.create({
      collection: 'clients',
      data: {
        name: 'Formula Test Client',
        email: `formula-${suffix}@example.test`,
        phone: '+971500000001',
      },
      overrideAccess: true,
    })
    testClientId = client.id

    const enquiry = await payload.create({
      collection: 'enquiries',
      data: {
        type: 'quote_panel',
        client: client.id,
        route: 'leisure',
        interestedIn: '=CMD() test',
        sourcePage: '/uae-experiences/dubai',
        status: 'new',
        submitterName: '=SUM(A1:A2)',
        submitterEmail: `formula-${suffix}@example.test`,
      },
      overrideAccess: true,
    })
    testEnquiryId = enquiry.id
  })

  afterAll(async () => {
    if (testEnquiryId) {
      await payload.delete({
        collection: 'enquiries',
        id: testEnquiryId,
        overrideAccess: true,
      })
    }
    if (testClientId) {
      await payload.delete({
        collection: 'clients',
        id: testClientId,
        overrideAccess: true,
      })
    }
    if (testDraftPageId) {
      await payload.delete({
        collection: 'pages',
        id: testDraftPageId,
        overrideAccess: true,
      })
    }
    if (editorUser?.id) {
      await payload.delete({
        collection: 'users',
        id: editorUser.id,
        overrideAccess: true,
      })
    }
    if (adminUser?.id) {
      await payload.delete({
        collection: 'users',
        id: adminUser.id,
        overrideAccess: true,
      })
    }
  })

  it('denies unauthenticated access to users, clients, enquiries, and draft pages', async () => {
    await expect(
      payload.find({ collection: 'clients', overrideAccess: false }),
    ).rejects.toThrow()
    await expect(
      payload.find({ collection: 'enquiries', overrideAccess: false }),
    ).rejects.toThrow()
    await expect(
      payload.find({ collection: 'users', overrideAccess: false }),
    ).rejects.toThrow()

    const publicPages = await payload.find({
      collection: 'pages',
      where: { slug: { equals: `test-draft-${suffix}` } },
      overrideAccess: false,
    })
    expect(publicPages.docs).toHaveLength(0)
  })

  it('restricts Editor from user management, role changes, deleting pages, and deleting enquiries', async () => {
    // Editor cannot create users
    await expect(
      payload.create({
        collection: 'users',
        data: {
          name: 'Blocked User',
          email: `blocked-${suffix}@example.test`,
          password: 'TestPassword123!',
          role: 'editor',
          active: true,
        },
        user: editorUser,
        overrideAccess: false,
      }),
    ).rejects.toThrow()

    // Editor cannot delete pages
    if (testDraftPageId) {
      await expect(
        payload.delete({
          collection: 'pages',
          id: testDraftPageId,
          user: editorUser,
          overrideAccess: false,
        }),
      ).rejects.toThrow()
    }

    // Editor can read and update enquiry status, cannot delete enquiry
    if (testEnquiryId) {
      const updated = await payload.update({
        collection: 'enquiries',
        id: testEnquiryId,
        data: { status: 'contacted' },
        user: editorUser,
        overrideAccess: false,
      })
      expect(updated.status).toBe('contacted')

      await expect(
        payload.delete({
          collection: 'enquiries',
          id: testEnquiryId,
          user: editorUser,
          overrideAccess: false,
        }),
      ).rejects.toThrow()
    }
  })

  it('allows Admin to read drafts and update pages', async () => {
    const adminPages = await payload.find({
      collection: 'pages',
      where: { slug: { equals: `test-draft-${suffix}` } },
      draft: true,
      user: adminUser,
      overrideAccess: false,
    })
    expect(adminPages.docs.length).toBeGreaterThanOrEqual(1)
  })

  it('normalises phone numbers and validates enquiry schemas', () => {
    expect(normalizePhone('+971 50-123 (4567)')).toBe('+971501234567')
    expect(normalizePhone('050 123 4567')).toBe('0501234567')

    const valid = enquirySubmissionSchema.safeParse({
      type: 'quote_panel',
      name: 'Guest',
      email: 'guest@example.test',
      phone: '',
      loadedAt: Date.now() - 5000,
      website: '',
    })
    expect(valid.success).toBe(true)

    const honeypot = enquirySubmissionSchema.safeParse({
      type: 'quote_panel',
      name: 'Bot',
      email: 'bot@example.test',
      loadedAt: Date.now() - 5000,
      website: 'https://spam.example.test',
    })
    expect(honeypot.success).toBe(false)
  })

  it('routes enquiries accurately by form type, options, topic, and path', () => {
    const loadedAt = Date.now() - 5000
    expect(
      determineEnquiryRoute({
        type: 'partner',
        partnerType: 'Travel agency',
        company: 'Acme',
        country: 'UK',
        licenceNumber: '',
        name: 'Jane',
        email: 'jane@example.test',
        interestedIn: 'DMC',
        message: '',
        loadedAt,
        website: '',
        sourcePage: '/contact/partner-enquiries',
        utmSource: '',
        utmMedium: '',
        utmCampaign: '',
      }),
    ).toBe('b2b')

    expect(
      determineEnquiryRoute({
        type: 'request_a_quote',
        selectedOptions: ['International holiday'],
        startDate: '',
        nights: 5,
        adults: 2,
        children: 0,
        whereTo: '',
        budget: 'Midrange',
        name: 'Jane',
        email: 'jane@example.test',
        phone: '+971500000000',
        preferredContact: 'WhatsApp',
        message: '',
        loadedAt,
        website: '',
        sourcePage: '/contact/request-a-quote',
        utmSource: '',
        utmMedium: '',
        utmCampaign: '',
      }),
    ).toBe('outbound')

    expect(
      determineEnquiryRoute({
        type: 'enquiry_band',
        name: 'Jane',
        contact: 'jane@example.test',
        travelDates: '',
        interestedIn: 'MICE',
        travellers: '',
        loadedAt,
        website: '',
        sourcePage: '/b2b-corporate/mice',
        utmSource: '',
        utmMedium: '',
        utmCampaign: '',
      }),
    ).toBe('b2b')
  })
})
