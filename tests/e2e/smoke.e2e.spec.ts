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

test.describe('Smoke & URL coverage', () => {
  test('loads /admin', async ({ page }) => {
    const adminResponse = await page.goto('/admin')
    expect(adminResponse?.status()).toBe(200)
    await expect(page.locator('body')).toBeVisible()
  })

  for (const url of ALL_URLS) {
    test(`${url} returns 200 and has a single h1`, async ({ page }) => {
      const res = await page.goto(url, { waitUntil: 'domcontentloaded' })
      expect(res?.status(), `${url} status`).toBe(200)
      await expect(page.locator('h1'), `${url} h1 count`).toHaveCount(1)
    })
  }

  test('unknown URL returns 404 page', async ({ page }) => {
    const res = await page.goto('/unknown-page-phase-12-check')
    expect(res?.status()).toBe(404)
    await expect(page.locator('h1')).toContainText(/not found/i)
  })
})
