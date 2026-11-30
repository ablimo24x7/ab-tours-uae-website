import 'dotenv/config'
import config from '@payload-config'
import { getPayload } from 'payload'

async function main() {
  const payload = await getPayload({ config })

  // 1. Ensure placeholder SVG in media
  const existingSvg = await payload.find({
    collection: 'media',
    where: { filename: { equals: 'partner-logo-placeholder.svg' } },
    limit: 1,
    overrideAccess: true,
  })
  let placeholderLogoId = existingSvg.docs[0]?.id
  if (!placeholderLogoId) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80" viewBox="0 0 240 80" role="img" aria-label="Partner logo"><rect width="240" height="80" rx="12" fill="#E5E7EB"/><text x="120" y="45" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#6B7280">Partner logo</text></svg>`
    const createdSvg = await payload.create({
      collection: 'media',
      data: {
        alt: 'Partner logo',
        caption: 'Placeholder — replace with real logo',
        credit: 'Placeholder — replace with real logo',
      },
      file: {
        data: Buffer.from(svg, 'utf-8'),
        mimetype: 'image/svg+xml',
        name: 'partner-logo-placeholder.svg',
        size: Buffer.byteLength(svg, 'utf-8'),
      },
      overrideAccess: true,
    })
    placeholderLogoId = createdSvg.id
  }

  // 2. Seed Partner logo 1-6
  for (let i = 1; i <= 6; i++) {
    const name = `Partner logo ${i}`
    const existing = await payload.find({
      collection: 'partners',
      where: { name: { equals: name } },
      limit: 1,
      overrideAccess: true,
    })
    const data = {
      name,
      logo: placeholderLogoId,
      group: 'Hotels & resorts' as const,
      website: '',
      showOnHomepage: true,
      permissionConfirmed: false,
      _status: 'published' as const,
    }
    if (existing.docs[0]) {
      await payload.update({
        collection: 'partners',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'partners',
        data,
        overrideAccess: true,
      })
    }
  }

  // 3. Ensure /about and /about/company-profile have partnersStrip block
  for (const slug of ['about', 'company-profile']) {
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      limit: 1,
      overrideAccess: true,
    })
    const page = res.docs[0]
    if (!page) continue
    const layout = page.layout || []
    if (layout.some((b) => b.blockType === 'partnersStrip')) continue

    const stripBlock = {
      blockType: 'partnersStrip' as const,
      label: 'Strategic Partners',
      heading: 'Our partners',
      filterGroup: 'homepage' as const,
    }

    let nextLayout
    if (slug === 'company-profile') {
      const kfIdx = layout.findIndex((b) => b.blockType === 'keyFacts')
      if (kfIdx >= 0) {
        nextLayout = [
          ...layout.slice(0, kfIdx + 1),
          stripBlock,
          ...layout.slice(kfIdx + 1),
        ]
      } else {
        nextLayout = [...layout, stripBlock]
      }
    } else {
      nextLayout = [...layout, stripBlock]
    }

    await payload.update({
      collection: 'pages',
      id: page.id,
      data: { layout: nextLayout, _status: 'published' },
      overrideAccess: true,
    })
    console.log(`Added partnersStrip to /${slug}`)
  }

  console.log('Dev DB 12E sync complete.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
