import { expect, test } from '@playwright/test'

const ALL_URLS = [
  '/',
  '/uae-experiences',
  '/uae-experiences/dubai',
  '/uae-experiences/abu-dhabi',
  '/uae-experiences/sharjah',
  '/uae-experiences/ras-al-khaimah',
  '/uae-experiences/fujairah',
  '/uae-experiences/umm-al-quwain',
  '/uae-experiences/activities',
  '/uae-experiences/day-trips',
  '/uae-experiences/day-trips/abu-dhabi-in-a-day',
  '/uae-experiences/uae-packages',
  '/uae-experiences/uae-packages/7-day-uae-highlights',
  '/uae-experiences/attraction-tickets',
  '/international-holidays',
  '/international-holidays/easy-visa-destinations',
  '/international-holidays/budget-packages',
  '/international-holidays/midrange-packages',
  '/international-holidays/premium-packages',
  '/international-holidays/cruises',
  '/international-holidays/bespoke-itineraries',
  '/b2b-corporate',
  '/b2b-corporate/dmc-services',
  '/b2b-corporate/transportation-services',
  '/b2b-corporate/mice',
  '/b2b-corporate/visa-services',
  '/b2b-corporate/corporate-travel',
  '/about',
  '/about/company-profile',
  '/about/why-ab-tours',
  '/about/strategic-partners',
  '/about/testimonials',
  '/resources',
  '/resources/travel-guides',
  '/resources/travel-guides/best-time-to-visit-the-uae',
  '/resources/blog',
  '/resources/blog/old-dubai-and-the-creek',
  '/resources/faqs',
  '/contact',
  '/contact/request-a-quote',
  '/contact/consultation-request',
  '/contact/partner-enquiries',
  '/privacy-policy',
  '/terms',
]

async function getTestPayload() {
  process.env.PLAYWRIGHT_NO_PUSH = '1'
  const { getPayload } = await import('payload')
  const { default: config } = await import('@payload-config')
  return getPayload({ config })
}

test.describe('Forms, links, and redirects', () => {
  test('enquiry endpoint enforces validation, honeypot, and 3s minimum time', async ({
    request,
  }) => {
    const fast = await request.post('/api/enquiry', {
      data: {
        type: 'quote_panel',
        name: 'Fast Bot',
        email: 'fast@example.test',
        loadedAt: Date.now(),
      },
    })
    expect(fast.status()).toBe(400)

    const honeypot = await request.post('/api/enquiry', {
      data: {
        type: 'quote_panel',
        name: 'Trap Bot',
        email: 'trap@example.test',
        website: 'http://spam.example.test',
        loadedAt: Date.now() - 5000,
      },
    })
    expect(honeypot.status()).toBe(400)
  })

  test('enquiries export is blocked without login', async ({ request }) => {
    const res = await request.get('/api/enquiries/export')
    expect(res.status()).toBe(403)
  })

  test('all four forms validate, announce errors, submit, create client & enquiry with right route', async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project DB form submission check',
    )
    test.setTimeout(180_000)

    const payload = await getTestPayload()
    const testIp = '203.0.113.99'
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': testIp })
    const clearRateLimit = async () => {
      const hits = await payload.find({
        collection: 'rateLimitHits',
        where: { ip: { equals: testIp } },
        limit: 50,
        overrideAccess: true,
      })
      for (const h of hits.docs) {
        await payload.delete({ collection: 'rateLimitHits', id: h.id, overrideAccess: true }).catch(() => {})
      }
    }
    await clearRateLimit()
    const createdEnquiryIds: number[] = []
    const createdClientIds: number[] = []

    const trackAndAssertEnquiry = async (
      clientWhere: Record<string, unknown>,
      expectedRoute: 'leisure' | 'outbound' | 'b2b',
    ) => {
      const clientRes = await payload.find({
        collection: 'clients',
        where: clientWhere as never,
        limit: 5,
        overrideAccess: true,
      })
      expect(clientRes.totalDocs).toBeGreaterThanOrEqual(1)
      const clientId = clientRes.docs[0].id
      createdClientIds.push(clientId)

      const enq = await payload.find({
        collection: 'enquiries',
        where: { client: { equals: clientId } },
        limit: 5,
        overrideAccess: true,
      })
      expect(enq.totalDocs).toBeGreaterThanOrEqual(1)
      const doc = enq.docs[0]
      expect(doc.route).toBe(expectedRoute)
      createdEnquiryIds.push(doc.id)
    }

    try {
      // 1. Quote panel (route: leisure)
      await page.goto('/uae-experiences/dubai', { waitUntil: 'domcontentloaded' })
      const drawer = page.locator('aside.drawer.open')
      await expect(async () => {
        await page.getByRole('button', { name: /Request a quote/i }).first().click()
        await expect(drawer).toBeVisible({ timeout: 1500 })
      }).toPass({ timeout: 15_000 })
      await drawer.getByRole('button', { name: /Send my request/i }).click()
      await expect(drawer.locator('[role="alert"]')).toBeVisible()
      await page.waitForTimeout(3200)
      await drawer.getByLabel('Full name').fill('E2E Quote Panel')
      await drawer.getByLabel('Email').fill('e2e-panel@example.test')
      await drawer.getByRole('button', { name: /Send my request/i }).click()
      await expect(page.locator('aside.drawer.sent')).toBeVisible({ timeout: 15_000 })
      await trackAndAssertEnquiry({ email: { equals: 'e2e-panel@example.test' } }, 'leisure')

      // 2. Request a Quote (International holiday -> route: outbound)
      await page.goto('/contact/request-a-quote', { waitUntil: 'load' })
      const quoteForm = page.locator('main form')
      await quoteForm.getByRole('checkbox', { name: /International holiday/i }).check()
      await quoteForm.locator('.pstep.on').getByRole('button', { name: /Next/i }).click()
      await expect(quoteForm.getByLabel('Start date')).toBeVisible({ timeout: 5000 })
      await quoteForm.locator('.pstep.on').getByRole('button', { name: /Next/i }).click()
      await quoteForm.locator('.pstep.on').getByRole('button', { name: /Send my request/i }).click()
      await expect(quoteForm.locator('.pstep.on [role="alert"]')).toBeVisible()
      await page.waitForTimeout(3200)
      await quoteForm.getByLabel('Full name').fill('E2E Request Quote')
      await quoteForm.locator('input[type="email"]').fill('e2e-quote@example.test')
      await quoteForm.getByLabel('Phone / WhatsApp').fill('+971500000101')
      await quoteForm.locator('.pstep.on').getByRole('button', { name: /Send my request/i }).click()
      await expect(quoteForm.locator('[role="status"]')).toBeVisible({ timeout: 15_000 })
      await trackAndAssertEnquiry({ email: { equals: 'e2e-quote@example.test' } }, 'outbound')

      // 3. Consultation request (Corporate / MICE -> route: b2b)
      await page.goto('/contact/consultation-request', { waitUntil: 'domcontentloaded' })
      const consultForm = page.locator('main form')
      await expect(async () => {
        await consultForm.getByRole('button', { name: /Request my consultation/i }).click()
        await expect(consultForm.locator('[role="alert"]')).toBeVisible({ timeout: 1500 })
      }).toPass({ timeout: 15_000 })
      await page.waitForTimeout(3200)
      await consultForm.locator('select').first().selectOption('Corporate / MICE')
      await consultForm.getByLabel('Full name').fill('E2E Consultation')
      await consultForm.getByLabel('Phone / WhatsApp').fill('+971500000202')
      await consultForm.getByRole('button', { name: /Request my consultation/i }).click()
      await expect(consultForm.locator('[role="status"]')).toBeVisible({ timeout: 15_000 })
      await trackAndAssertEnquiry({ phone: { equals: '+971500000202' } }, 'b2b')

      // 4. Partner enquiry (route: b2b)
      await page.goto('/contact/partner-enquiries', { waitUntil: 'domcontentloaded' })
      const partnerForm = page.locator('main form')
      await expect(async () => {
        await partnerForm.getByRole('button', { name: /Send partner enquiry/i }).click()
        await expect(partnerForm.locator('[role="alert"]')).toBeVisible({ timeout: 1500 })
      }).toPass({ timeout: 15_000 })
      await page.waitForTimeout(3200)
      await partnerForm.getByLabel('Company name').fill('E2E Partner Co')
      await partnerForm.getByLabel('Country').fill('UAE')
      await partnerForm.getByLabel('Contact name').fill('E2E Partner')
      await partnerForm.locator('input[type="email"]').fill('e2e-partner@example.test')
      await partnerForm.getByRole('button', { name: /Send partner enquiry/i }).click()
      await expect(partnerForm.locator('[role="status"]')).toBeVisible({ timeout: 15_000 })
      await trackAndAssertEnquiry({ email: { equals: 'e2e-partner@example.test' } }, 'b2b')
    } finally {
      for (const id of createdEnquiryIds) {
        await payload.delete({ collection: 'enquiries', id, overrideAccess: true }).catch(() => {})
      }
      for (const id of [...new Set(createdClientIds)]) {
        await payload.delete({ collection: 'clients', id, overrideAccess: true }).catch(() => {})
      }
      await clearRateLimit()
    }
  })

  const checkedLinks = new Set<string>()
  for (const p of ALL_URLS) {
    test(`no broken internal links on ${p}`, async ({ page, request }) => {
      test.setTimeout(90_000)
      await page.goto(p, { waitUntil: 'domcontentloaded' })
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href^="/"]'))
          .map((a) => a.getAttribute('href') || '')
          .filter((h) => h && !h.startsWith('/#') && !h.startsWith('/api/')),
      )
      const toCheck: string[] = []
      for (const href of hrefs) {
        const clean = href.split('#')[0] || '/'
        if (checkedLinks.has(clean)) continue
        checkedLinks.add(clean)
        toCheck.push(clean)
      }
      await Promise.all(
        toCheck.map(async (clean) => {
          const res = await request.get(clean)
          expect(res.status(), `Broken link ${clean} found on ${p}`).toBeLessThan(400)
        }),
      )
    })
  }

  test('renaming a published page keeps old URL working with 301/308 redirect', async ({
    request,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project DB rename-redirect check',
    )
    test.setTimeout(120_000)
    const payload = await getTestPayload()
    const stamp = Date.now()
    const oldSlug = `phase12-old-${stamp}`
    const newSlug = `phase12-new-${stamp}`
    const createdPage = await payload.create({
      collection: 'pages',
      data: {
        title: 'Phase 12 Redirect Test',
        slug: oldSlug,
        _status: 'published',
      },
      overrideAccess: true,
    })

    try {
      await payload.update({
        collection: 'pages',
        id: createdPage.id,
        data: {
          slug: newSlug,
          _status: 'published',
        },
        overrideAccess: true,
      })

      const res = await request.get(`/${oldSlug}`, { maxRedirects: 0 })
      expect([301, 308]).toContain(res.status())
      expect(res.headers()['location']).toMatch(new RegExp(`/${newSlug}$`))
    } finally {
      await payload
        .delete({ collection: 'pages', id: createdPage.id, overrideAccess: true })
        .catch(() => {})
      const redirects = await payload.find({
        collection: 'redirects',
        where: { from: { equals: `/${oldSlug}` } },
        limit: 10,
        overrideAccess: true,
      })
      for (const r of redirects.docs) {
        await payload
          .delete({ collection: 'redirects', id: r.id, overrideAccess: true })
          .catch(() => {})
      }
    }
  })

  test('old multi-city-packages URLs redirect permanently to uae-packages', async ({
    request,
  }) => {
    const listRes = await request.get('/uae-experiences/multi-city-packages', {
      maxRedirects: 0,
    })
    expect([301, 308]).toContain(listRes.status())
    expect(listRes.headers()['location']).toMatch(/\/uae-experiences\/uae-packages$/)

    const detailRes = await request.get(
      '/uae-experiences/multi-city-packages/7-day-uae-highlights',
      { maxRedirects: 0 },
    )
    expect([301, 308]).toContain(detailRes.status())
    expect(detailRes.headers()['location']).toMatch(
      /\/uae-experiences\/uae-packages\/7-day-uae-highlights$/,
    )
  })

  test('single-emirate UAE package renders with one route stop and no connector', async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project single-emirate package check',
    )
    test.setTimeout(90_000)
    const payload = await getTestPayload()
    const dubai = await payload.find({
      collection: 'emirates',
      where: { slug: { equals: 'dubai' } },
      limit: 1,
      overrideAccess: true,
    })
    const dubaiId = dubai.docs[0]?.id
    expect(dubaiId).toBeTruthy()

    const slug = `dubai-only-escape-${Date.now()}`
    const created = await payload.create({
      collection: 'packages',
      data: {
        title: 'Dubai Only Escape',
        slug,
        days: 3,
        style: 'Culture',
        route: [dubaiId!],
        intro: 'Three days focused purely on Dubai.',
        price: { priceType: 'from', amountAED: 1990, priceNote: 'per person' },
        _status: 'published',
      },
      overrideAccess: true,
    })

    try {
      await page.goto(`/uae-experiences/uae-packages/${slug}`, {
        waitUntil: 'domcontentloaded',
      })
      await expect(page.locator('h1')).toContainText('Dubai Only Escape')
      const routeEl = page.locator('.route').first()
      await expect(routeEl).toContainText('Dubai')
      await expect(routeEl.locator('i')).toHaveCount(0)
    } finally {
      await payload
        .delete({ collection: 'packages', id: created.id, overrideAccess: true })
        .catch(() => {})
    }
  })

  const leakedActivityIds: number[] = []

  test.afterAll(async () => {
    if (leakedActivityIds.length === 0) return
    const payload = await getTestPayload()
    for (const id of leakedActivityIds) {
      await payload.delete({ collection: 'activities', id, overrideAccess: true }).catch(() => {})
    }
  })

  test('activities list, detail, emirate section, quote pre-fill, and axe pass with Dubai & Abu Dhabi activities', async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project activities CRUD & template check',
    )
    test.setTimeout(240_000)
    const payload = await getTestPayload()
    const [dubaiRes, abuDhabiRes] = await Promise.all([
      payload.find({ collection: 'emirates', where: { slug: { equals: 'dubai' } }, limit: 1, overrideAccess: true }),
      payload.find({ collection: 'emirates', where: { slug: { equals: 'abu-dhabi' } }, limit: 1, overrideAccess: true }),
    ])
    const dubaiId = dubaiRes.docs[0]?.id
    const abuDhabiId = abuDhabiRes.docs[0]?.id
    expect(dubaiId).toBeTruthy()
    expect(abuDhabiId).toBeTruthy()

    const stamp = Date.now()
    const createdIds: number[] = []
    const specs = [
      { title: 'Test Dubai Desert Safari', slug: `test-dubai-safari-${stamp}`, emirate: dubaiId!, featured: true, sortOrder: 1 },
      { title: 'Test Dubai Marina Cruise', slug: `test-dubai-cruise-${stamp}`, emirate: dubaiId!, featured: false, sortOrder: 2 },
      { title: 'Test Abu Dhabi Kayaking', slug: `test-ad-kayak-${stamp}`, emirate: abuDhabiId!, featured: true, sortOrder: 1 },
      { title: 'Test Abu Dhabi Yacht Tour', slug: `test-ad-yacht-${stamp}`, emirate: abuDhabiId!, featured: false, sortOrder: 2 },
    ]

    try {
      for (const s of specs) {
        const doc = await payload.create({
          collection: 'activities',
          data: {
            title: s.title,
            slug: s.slug,
            emirate: s.emirate,
            category: 'Adventure',
            shortDescription: 'Test activity description.',
            duration: '4 hours',
            pickup: 'Dubai & Abu Dhabi hotels',
            included: [{ text: 'Shared transfer' }],
            ticketTypes: [{ name: 'Standard' }],
            price: { priceType: 'from', amountAED: 250, priceNote: 'per person' },
            sortOrder: s.sortOrder,
            featuredOnEmiratePage: s.featured,
            _status: 'published',
          },
          overrideAccess: true,
        })
        createdIds.push(doc.id)
        leakedActivityIds.push(doc.id)
      }

      // 1. Activities list page
      await page.goto('/uae-experiences/activities', { waitUntil: 'domcontentloaded' })
      await expect(page.locator('h1')).toHaveText('Activities')
      await expect(page.getByText('Test Dubai Desert Safari').first()).toBeVisible()

      // 2. Activity detail page + quote pre-fill + axe
      const detailUrl = `/uae-experiences/activities/${specs[0].slug}`
      for (const vp of [
        { width: 1440, height: 900 },
        { width: 768, height: 1024 },
        { width: 375, height: 812 },
      ]) {
        await page.setViewportSize(vp)
        await page.goto(detailUrl, { waitUntil: 'domcontentloaded' })
        await expect(page.locator('h1')).toHaveText(specs[0].title)
      }
      await page.setViewportSize({ width: 1440, height: 900 })
      const { default: AxeBuilder } = await import('@axe-core/playwright')
      await page.addStyleTag({
        content: '.rv { transition: none !important; opacity: 1 !important; transform: none !important; }',
      })
      const axeRes = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .exclude('.site-header:not(.solid)')
        .analyze()
      const nonContrastBlocking = axeRes.violations.filter(
        (v) => v.id !== 'color-contrast' && (v.impact === 'serious' || v.impact === 'critical'),
      )
      expect(nonContrastBlocking).toEqual([])

      // 3. Emirate pages show Activities jump link, section heading, and quote pre-fill
      await page.goto('/uae-experiences/dubai', { waitUntil: 'load' })
      await expect(page.locator('.jump a[href="#activities"]')).toHaveText('Activities')
      await expect(page.locator('#activities h2')).toContainText('Activities in Dubai')
      await page
        .locator('#activities button[data-quote="Activity: Test Dubai Desert Safari"]')
        .first()
        .click()
      await expect(page.locator('aside.drawer.open').getByLabel(/interested in/i)).toHaveValue(
        'Activity: Test Dubai Desert Safari',
      )

      await page.goto('/uae-experiences/abu-dhabi', { waitUntil: 'domcontentloaded' })
      await expect(page.locator('#activities h2')).toContainText('Activities in Abu Dhabi')
      await expect(page.getByText('Test Abu Dhabi Kayaking').first()).toBeVisible()
    } finally {
      for (const id of createdIds) {
        await payload.delete({ collection: 'activities', id, overrideAccess: true }).catch(() => {})
      }
    }
  })

  test('Phase 12C: ticket detail page, card link, and axe', async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project Phase 12C ticket detail check',
    )
    test.setTimeout(120_000)
    const payload = await getTestPayload()

    const ticketRes = await payload.find({
      collection: 'tickets',
      where: { _status: { equals: 'published' } },
      limit: 1,
      overrideAccess: true,
    })
    const ticket = ticketRes.docs[0]
    expect(ticket?.slug).toBeTruthy()
    const ticketUrl = `/uae-experiences/attraction-tickets/${ticket.slug}`

    await page.goto('/uae-experiences/attraction-tickets', { waitUntil: 'domcontentloaded' })
    await expect(page.locator(`a[href="${ticketUrl}"]`).first()).toBeVisible()

    const tRes = await page.goto(ticketUrl, { waitUntil: 'domcontentloaded' })
    expect(tRes?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveText(ticket.name)
    await expect(page.getByText(/Ticket requests are confirmed by our team/i)).toBeVisible()

    const { default: AxeBuilder } = await import('@axe-core/playwright')
    await page.addStyleTag({
      content: '.rv { transition: none !important; opacity: 1 !important; transform: none !important; }',
    })
    const ticketAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('.site-header:not(.solid)')
      .analyze()
    expect(
      ticketAxe.violations.filter(
        (v) => v.id !== 'color-contrast' && (v.impact === 'serious' || v.impact === 'critical'),
      ),
    ).toEqual([])
  })

  test('Phase 12C: destination detail page, card link, wrong-style 404, and axe', async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project Phase 12C destination detail check',
    )
    test.setTimeout(120_000)
    const payload = await getTestPayload()

    const stylesRes = await payload.find({
      collection: 'holidayStyles',
      where: { _status: { equals: 'published' } },
      limit: 20,
      depth: 1,
      overrideAccess: true,
    })
    const styleWithDest = stylesRes.docs.find(
      (s) => Array.isArray(s.destinations) && s.destinations.length > 0,
    )
    expect(styleWithDest).toBeTruthy()
    const firstDest = styleWithDest!.destinations!.find(
      (d): d is Exclude<typeof d, number> => typeof d === 'object' && d !== null,
    )
    expect(firstDest?.slug).toBeTruthy()
    const destUrl = `/international-holidays/${styleWithDest!.slug}/${firstDest!.slug}`

    await page.goto(`/international-holidays/${styleWithDest!.slug}`, {
      waitUntil: 'domcontentloaded',
    })
    await expect(page.locator(`a[href="${destUrl}"]`).first()).toBeVisible()

    const dRes = await page.goto(destUrl, { waitUntil: 'domcontentloaded' })
    expect(dRes?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveText(firstDest!.name)

    const { default: AxeBuilder } = await import('@axe-core/playwright')
    await page.addStyleTag({
      content: '.rv { transition: none !important; opacity: 1 !important; transform: none !important; }',
    })
    const destAxe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('.site-header:not(.solid)')
      .analyze()
    expect(
      destAxe.violations.filter(
        (v) => v.id !== 'color-contrast' && (v.impact === 'serious' || v.impact === 'critical'),
      ),
    ).toEqual([])

    const wrongStyle = stylesRes.docs.find(
      (s) =>
        s.slug !== styleWithDest!.slug &&
        !(s.destinations || []).some(
          (d) => typeof d === 'object' && d !== null && d.slug === firstDest!.slug,
        ),
    )
    if (wrongStyle) {
      const wrongRes = await page.goto(
        `/international-holidays/${wrongStyle.slug}/${firstDest!.slug}`,
        { waitUntil: 'domcontentloaded' },
      )
      expect(wrongRes?.status()).toBe(404)
    }
  })

  test('Phase 12C: emirate Good to know details show only when filled', async ({
    page,
    browserName,
  }, testInfo) => {
    test.skip(
      browserName !== 'chromium' || testInfo.project.name !== 'chromium',
      'Single-project Phase 12C emirate Good to know check',
    )
    test.setTimeout(240_000)
    const payload = await getTestPayload()

    const dubaiRes = await payload.find({
      collection: 'emirates',
      where: { slug: { equals: 'dubai' } },
      limit: 1,
      overrideAccess: true,
    })
    const dubai = dubaiRes.docs[0]
    expect(dubai).toBeTruthy()
    const prevBestTimeDetails = dubai.bestTimeDetails || ''

    try {
      await page.goto('/uae-experiences/dubai', { waitUntil: 'domcontentloaded' })
      if (!prevBestTimeDetails) {
        await expect(page.getByText('More about visiting Dubai')).toHaveCount(0)
      }
      await payload.update({
        collection: 'emirates',
        id: dubai.id,
        data: {
          bestTimeDetails: 'October to April brings pleasant temperatures across Dubai.',
        },
        overrideAccess: true,
      })
      await page.goto('/uae-experiences/dubai', { waitUntil: 'domcontentloaded' })
      await expect(page.getByText('More about visiting Dubai')).toBeVisible()
      await expect(
        page.getByText('October to April brings pleasant temperatures across Dubai.'),
      ).toBeVisible()
    } finally {
      await payload
        .update({
          collection: 'emirates',
          id: dubai.id,
          data: { bestTimeDetails: prevBestTimeDetails || null },
          overrideAccess: true,
        })
        .catch(() => {})
    }
  })
})
