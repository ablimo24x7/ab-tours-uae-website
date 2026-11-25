import { chromium } from '@playwright/test'
import lighthouse from 'lighthouse'

const BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const PATHS = [
  '/',
  '/uae-experiences/dubai',
  '/uae-experiences/multi-city-packages/7-day-uae-highlights',
  '/contact/request-a-quote',
]

async function main() {
  const port = 9222
  const browser = await chromium.launch({
    args: [`--remote-debugging-port=${port}`],
  })

  try {
    for (const p of PATHS) {
      const url = `${BASE_URL}${p}`
      const runnerResult = await lighthouse(url, {
        port,
        output: 'json',
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        formFactor: 'mobile',
        screenEmulation: {
          mobile: true,
          width: 375,
          height: 812,
          deviceScaleFactor: 2,
          disabled: false,
        },
      })

      if (!runnerResult?.lhr) continue
      const { categories, audits } = runnerResult.lhr
      const scores = Object.fromEntries(
        Object.entries(categories).map(([k, v]) => [
          k,
          Math.round((v.score || 0) * 100),
        ]),
      )

      const opportunities = Object.values(audits)
        .filter(
          (a) =>
            a.score !== null &&
            a.score < 0.9 &&
            (a.details?.type === 'opportunity' || a.scoreDisplayMode === 'numeric'),
        )
        .sort((a, b) => (a.score || 0) - (b.score || 0))
        .slice(0, 3)
        .map((a) => `${a.title} (${a.displayValue || `score ${Math.round((a.score || 0) * 100)}`})`)

      console.log(JSON.stringify({ path: p, scores, topIssues: opportunities }))
    }
  } finally {
    await browser.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
