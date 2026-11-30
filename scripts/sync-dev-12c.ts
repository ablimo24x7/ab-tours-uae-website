import 'dotenv/config'
import config from '@payload-config'
import { sql } from '@payloadcms/db-postgres'
import { getPayload } from 'payload'
import { overviewPages, siteData } from '../src/content/static/site'
import { createMediaSeeder } from '../src/seed/mediaHelper'

async function main() {
  const payload = await getPayload({ config })

  // 1. Backfill slugs on tickets and destinations if null
  await payload.db.drizzle.execute(sql`
    UPDATE "tickets"
    SET "slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE ("slug" IS NULL OR "slug" = '') AND "name" IS NOT NULL;
  `)
  await payload.db.drizzle.execute(sql`
    UPDATE "_tickets_v"
    SET "version_slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("version_name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE ("version_slug" IS NULL OR "version_slug" = '') AND "version_name" IS NOT NULL;
  `)
  await payload.db.drizzle.execute(sql`
    UPDATE "destinations"
    SET "slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE ("slug" IS NULL OR "slug" = '') AND "name" IS NOT NULL;
  `)
  await payload.db.drizzle.execute(sql`
    UPDATE "_destinations_v"
    SET "version_slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("version_name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE ("version_slug" IS NULL OR "version_slug" = '') AND "version_name" IS NOT NULL;
  `)

  // 2. Delete any leftover test activities from dev DB
  const leftover = await payload.find({
    collection: 'activities',
    where: { title: { like: 'Test %' } },
    limit: 50,
    overrideAccess: true,
  })
  for (const doc of leftover.docs) {
    await payload.delete({ collection: 'activities', id: doc.id, overrideAccess: true })
    console.log('Deleted leftover test activity:', doc.title)
  }

  // 3. Ensure header global has Activities right after Day Trips
  const media = createMediaSeeder(payload)
  const mainMenu = await Promise.all(
    siteData.header.navGroups.map(async (grp) => {
      const photoId = await media.ensureImage(grp.featureImage.url, grp.featureImage.alt)
      return {
        label: grp.label,
        link: { type: 'internal' as const, internalPath: grp.overviewHref },
        introText: grp.intro,
        featurePhoto: photoId || undefined,
        dropdownLinks: grp.items.map((item) => ({
          name: item.title,
          shortLine: item.description,
          link: { type: 'internal' as const, internalPath: item.href },
        })),
      }
    }),
  )
  await payload.updateGlobal({
    slug: 'header',
    data: {
      tagline: siteData.header.tagline,
      topLinks: siteData.header.topLinks.map((t) => ({
        label: t.label,
        link: { type: 'internal' as const, internalPath: t.href },
      })),
      mainMenu,
      ctaLabel: siteData.header.ctaLabel,
      ctaLink: { type: 'internal' as const, internalPath: siteData.header.ctaHref },
    },
    overrideAccess: true,
  })
  console.log('Synced header global with Activities after Day Trips')

  // 4. Update /uae-experiences overview page linkCards to include Activities
  const uaePageRes = await payload.find({
    collection: 'pages',
    where: {
      and: [{ slug: { equals: 'uae-experiences' } }, { parent: { exists: false } }],
    },
    limit: 1,
    overrideAccess: true,
  })
  const uaePage = uaePageRes.docs[0]
  const ov = overviewPages['uae-experiences']
  if (uaePage && ov) {
    const newLayout = (uaePage.layout || []).map((blk) => {
      if (blk.blockType === 'linkCards') {
        return {
          ...blk,
          cards: ov.cards.map((c) => ({
            eyebrow: c.eyebrow,
            title: c.title,
            description: c.description,
            link: { type: 'internal' as const, internalPath: c.href },
          })),
        }
      }
      return blk
    })
    await payload.update({
      collection: 'pages',
      id: uaePage.id,
      data: { layout: newLayout, _status: 'published' },
      overrideAccess: true,
    })
    console.log('Synced /uae-experiences overview page with Activities card')
  }

  console.log('Dev DB sync complete.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
