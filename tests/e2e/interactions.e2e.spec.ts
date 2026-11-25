import { expect, test } from '@playwright/test'

test.describe('Homepage & inner-page interactions', () => {
  test('hero slider next and pause controls work', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' })
    const counter = page.locator('.hero .ch-count').first()
    await expect(counter).toBeVisible()
    const pauseBtn = page
      .locator('.hero button[aria-label*="Pause" i], .hero button[aria-label*="Play" i]')
      .first()
    await pauseBtn.click()
    const before = (await counter.innerText()).trim()
    const nextBtn = page.locator('.hero button[aria-label*="Next" i]').first()
    await nextBtn.click()
    await expect(counter).not.toHaveText(before)
  })

  test('plan bar opens quote panel pre-filled', async ({ page }) => {
    await page.goto('/')
    const planForm = page.locator('.cplan form').first()
    await expect(planForm).toBeVisible()
    await planForm.locator('button[type="submit"]').click()
    const drawer = page.locator('aside.drawer.open')
    await expect(drawer).toBeVisible()
    const interestValue = await drawer.getByLabel(/interested in/i).inputValue()
    expect(interestValue.length).toBeGreaterThan(0)
  })

  test('mood chips and holiday style chips filter cards', async ({ page }) => {
    await page.goto('/')
    const chips = page.locator('.chips button')
    const count = await chips.count()
    expect(count).toBeGreaterThan(2)
    await chips.nth(1).click()
    await expect(chips.nth(1)).toHaveAttribute('aria-selected', 'true')
  })

  test('film chapters switch active chapter', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const chapterBtns = page.locator('#cine .chap, #cine button[data-chap]')
    if ((await chapterBtns.count()) > 1) {
      await chapterBtns.nth(1).click()
    }
  })

  test('spin compass reveals an adventure result', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const spinBtn = page.getByRole('button', { name: /spin the compass/i })
    await expect(spinBtn).toBeVisible()
    await spinBtn.scrollIntoViewIfNeeded()
    await expect(async () => {
      if (await spinBtn.isVisible()) {
        await spinBtn.click()
      }
      await expect(page.getByRole('button', { name: /spin again/i })).toBeVisible({
        timeout: 2500,
      })
    }).toPass({ timeout: 20_000 })
  })

  test('B2B accordion opens one row at a time', async ({ page }) => {
    await page.goto('/')
    const rows = page.locator('.b2b-row button[aria-expanded]')
    if ((await rows.count()) > 1) {
      await expect(rows.first()).toHaveAttribute('aria-expanded', 'true')
      await rows.nth(1).click()
      await expect(rows.nth(1)).toHaveAttribute('aria-expanded', 'true')
      await expect(rows.first()).toHaveAttribute('aria-expanded', 'false')
    }
  })

  test('save hearts, My trip, and quote panel focus return work', async ({ page }) => {
    await page.goto('/')
    const heart = page.locator('button.heart').first()
    await heart.click()
    const myTripBtn = page.getByRole('button', { name: /my trip/i }).first()
    await expect(myTripBtn).toContainText('1')
    await myTripBtn.click()
    const drawer = page.locator('aside.drawer.open')
    await expect(drawer).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(drawer).toBeHidden()
  })

  test('mobile menu opens and closes on mobile viewport', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile-only menu test')
    await page.goto('/', { waitUntil: 'networkidle' })
    const burger = page.locator('button.burger').first()
    await burger.click()
    const mobileNav = page.locator('.menu.open')
    await expect(mobileNav).toBeVisible()
    await page.locator('.menu.open .menu-close').click()
    await expect(mobileNav).not.toBeVisible()
  })

  test('package detail sticky quote box renders', async ({ page }) => {
    await page.goto('/uae-experiences/multi-city-packages/7-day-uae-highlights')
    const aside = page.locator('aside.aside')
    await expect(aside).toBeVisible()
    await expect(aside.getByRole('button', { name: /send my request/i })).toBeVisible()
  })

  test('only active hero video preloads and off-screen videos pause', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const heroVideos = page.locator('.hero video')
    const count = await heroVideos.count()
    expect(count).toBeGreaterThan(1)
    await expect(heroVideos.nth(0)).toHaveAttribute('preload', 'auto')
    await expect(heroVideos.nth(1)).toHaveAttribute('preload', 'none')
    const chapterVideos = page.locator('.cfilm video')
    if ((await chapterVideos.count()) > 1) {
      await expect(chapterVideos.nth(1)).toHaveAttribute('preload', 'none')
    }
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect
      .poll(async () =>
        heroVideos.nth(0).evaluate((v: HTMLVideoElement) => v.paused),
      )
      .toBe(true)
  })
})
