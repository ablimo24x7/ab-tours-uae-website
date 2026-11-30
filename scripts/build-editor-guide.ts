import 'dotenv/config'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { chromium } from '@playwright/test'
import { getPayload } from 'payload'

const BASE_URL = 'http://localhost:3000'
const IMG_DIR = path.resolve(process.cwd(), 'docs/editor-guide-images')
const GUIDE_MD = path.resolve(process.cwd(), 'docs/editor-guide.md')
const GUIDE_PDF = path.resolve(process.cwd(), 'docs/editor-guide.pdf')

fs.mkdirSync(IMG_DIR, { recursive: true })

async function waitForServer(url: string, timeoutMs = 60000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.status < 500) return
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 1000))
  }
  throw new Error('Server did not start in time')
}

function mdToHtml(md: string): string {
  const lines = md.split(/\r?\n/)
  const out: string[] = []
  let inList = false
  let inTable = false

  const closeList = () => {
    if (inList) {
      out.push('</ul>')
      inList = false
    }
  }
  const closeTable = () => {
    if (inTable) {
      out.push('</tbody></table>')
      inTable = false
    }
  }

  const inline = (s: string) =>
    s
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt: string, src: string) => {
        const abs = path.resolve(path.dirname(GUIDE_MD), src)
        if (!fs.existsSync(abs)) return ''
        const b64 = fs.readFileSync(abs).toString('base64')
        return `<figure><img src="data:image/png;base64,${b64}" alt="${alt}" /><figcaption>${alt}</figcaption></figure>`
      })
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')

  for (const line of lines) {
    if (line.trim() === '---') {
      closeList()
      closeTable()
      out.push('<hr />')
      continue
    }
    if (line.startsWith('# ')) {
      closeList()
      closeTable()
      out.push(`<h1>${inline(line.slice(2))}</h1>`)
      continue
    }
    if (line.startsWith('## ')) {
      closeList()
      closeTable()
      out.push(`<h2>${inline(line.slice(3))}</h2>`)
      continue
    }
    if (line.startsWith('|')) {
      closeList()
      const cells = line.split('|').slice(1, -1).map((c) => c.trim())
      if (cells.every((c) => /^-+$/.test(c))) continue
      if (!inTable) {
        inTable = true
        out.push('<table><thead><tr>' + cells.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>')
      } else {
        out.push('<tr>' + cells.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>')
      }
      continue
    }
    closeTable()
    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      if (!inList) {
        out.push('<ul>')
        inList = true
      }
      const txt = line.replace(/^([-*]|\d+\.)\s+/, '')
      out.push(`<li>${inline(txt)}</li>`)
      continue
    }
    closeList()
    if (line.trim()) {
      out.push(`<p>${inline(line)}</p>`)
    }
  }
  closeList()
  closeTable()

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  body { font-family: 'Segoe UI', system-ui, sans-serif; color: #1C2440; line-height: 1.55; max-width: 820px; margin: 0 auto; padding: 28px 36px; font-size: 13px; }
  h1 { font-size: 26px; color: #263259; border-bottom: 2px solid #E2D8C8; padding-bottom: 10px; margin-bottom: 16px; }
  h2 { font-size: 18px; color: #263259; margin-top: 28px; page-break-after: avoid; }
  p, li { color: #2A324B; }
  ul { padding-left: 20px; }
  li { margin-bottom: 5px; }
  code { background: #F5EFE6; padding: 1px 5px; border-radius: 4px; font-size: 12px; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 12px; }
  th, td { border: 1px solid #E2D8C8; padding: 7px 10px; text-align: left; }
  th { background: #F5EFE6; color: #263259; }
  hr { border: none; border-top: 1px solid #E2D8C8; margin: 20px 0; }
  figure { margin: 14px 0; page-break-inside: avoid; }
  figure img { width: 100%; border: 1px solid #E2D8C8; border-radius: 8px; }
  figcaption { font-size: 11px; color: #6A6F7E; margin-top: 4px; text-align: center; }
</style>
</head>
<body>${out.join('\n')}</body>
</html>`
}

async function main() {
  const payload = await getPayload({ config })
  const tempEmail = `guide-capture-${Date.now()}@example.test`
  const tempPassword = 'GuideCapture123!'
  const tempUser = await payload.create({
    collection: 'users',
    data: {
      name: 'Guide Capture Admin',
      email: tempEmail,
      password: tempPassword,
      role: 'admin',
      active: true,
    },
    overrideAccess: true,
  })

  const server = spawn('pnpm', ['start'], {
    stdio: 'ignore',
    shell: true,
    env: process.env,
  })

  try {
    await waitForServer(`${BASE_URL}/admin`)
    const browser = await chromium.launch()
    try {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

      await page.goto(`${BASE_URL}/admin/login`, { waitUntil: 'networkidle' })
      await page.screenshot({ path: path.join(IMG_DIR, '01-login.png') })

      await page.fill('input[name="email"], #field-email', tempEmail)
      await page.fill('input[name="password"], #field-password', tempPassword)
      await Promise.all([
        page.waitForURL((u) => !u.pathname.includes('/login'), { timeout: 30000 }),
        page.click('button[type="submit"]'),
      ])
      await page.waitForLoadState('networkidle')
      await page.waitForTimeout(1000)
      await page.screenshot({ path: path.join(IMG_DIR, '02-dashboard.png') })

      await page.goto(`${BASE_URL}/admin/collections/pages`, { waitUntil: 'networkidle' })
      const hpLink = page.locator('a', { hasText: 'Homepage' }).first()
      if (await hpLink.isVisible()) {
        await hpLink.click()
        await page.waitForLoadState('networkidle')
        await page.waitForTimeout(1000)
      }
      await page.screenshot({ path: path.join(IMG_DIR, '03-homepage.png') })

      await page.goto(`${BASE_URL}/admin/collections/media`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(1000)
      await page.screenshot({ path: path.join(IMG_DIR, '04-media.png') })

      await page.goto(`${BASE_URL}/admin/collections/enquiries`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(1000)
      await page.screenshot({ path: path.join(IMG_DIR, '05-enquiries.png') })

      const md = fs.readFileSync(GUIDE_MD, 'utf-8')
      const html = mdToHtml(md)
      await page.setContent(html, { waitUntil: 'load' })
      await page.pdf({
        path: GUIDE_PDF,
        format: 'A4',
        printBackground: true,
        margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
      })
      console.log('Generated docs/editor-guide.pdf and 5 admin screenshots.')
    } finally {
      await browser.close()
    }
  } finally {
    server.kill()
    await payload.delete({ collection: 'users', id: tempUser.id, overrideAccess: true }).catch(() => {})
  }
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
