import { chromium } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const PROTOTYPE_URL = pathToFileURL(
  path.resolve('design/prototype-c6.html'),
).href

const ROUTES = [
  { name: '01-home', protoHash: '#/', appPath: '/' },
  {
    name: '02-dubai',
    protoHash: '#/uae-experiences/dubai',
    appPath: '/uae-experiences/dubai',
  },
  {
    name: '03-package-detail',
    protoHash: '#/uae-experiences/multi-city-packages/7-day-uae-highlights',
    appPath: '/uae-experiences/multi-city-packages/7-day-uae-highlights',
  },
  {
    name: '04-holiday-style',
    protoHash: '#/international-holidays/easy-visa-destinations',
    appPath: '/international-holidays/easy-visa-destinations',
  },
  {
    name: '05-b2b-dmc',
    protoHash: '#/b2b-corporate/dmc-services',
    appPath: '/b2b-corporate/dmc-services',
  },
  {
    name: '06-request-quote',
    protoHash: '#/contact/request-a-quote',
    appPath: '/contact/request-a-quote',
  },
]

const VIEWPORTS = [
  { label: '1440', width: 1440, height: 900 },
  { label: '768', width: 768, height: 1024 },
  { label: '375', width: 375, height: 812 },
]

async function main() {
  const outDir = path.resolve('qa/visual')
  fs.mkdirSync(outDir, { recursive: true })

  const browser = await chromium.launch()
  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      })
      const page = await context.newPage()

      for (const route of ROUTES) {
        await page.goto(`${PROTOTYPE_URL}${route.protoHash}`, {
          waitUntil: 'networkidle',
        })
        await page.waitForTimeout(500)
        await page.screenshot({
          path: path.join(outDir, `${route.name}-${vp.label}-prototype.png`),
        })

        await page.goto(`${BASE_URL}${route.appPath}`, {
          waitUntil: 'networkidle',
        })
        await page.waitForTimeout(500)
        await page.screenshot({
          path: path.join(outDir, `${route.name}-${vp.label}-app.png`),
        })
      }

      await context.close()
    }
  } finally {
    await browser.close()
  }
  console.log(`Visual screenshots saved to ${outDir}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
