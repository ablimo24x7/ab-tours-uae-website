import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig, type PayloadRequest } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { isAdmin, isAdminOrEditor } from './access'
import { buildCollectionUrl, buildPageUrl } from './lib/urlResolver'

import { Activities } from './collections/Activities'
import { Adventures } from './collections/Adventures'
import { B2BServices } from './collections/B2BServices'
import { BlogPosts } from './collections/BlogPosts'
import { Clients } from './collections/Clients'
import { DayTrips } from './collections/DayTrips'
import { Destinations } from './collections/Destinations'
import { Emirates } from './collections/Emirates'
import { Enquiries } from './collections/Enquiries'
import { FAQs } from './collections/FAQs'
import { Guides } from './collections/Guides'
import { HolidayStyles } from './collections/HolidayStyles'
import { Media } from './collections/Media'
import { Packages } from './collections/Packages'
import { Pages } from './collections/Pages'
import { Partners } from './collections/Partners'
import { RateLimitHits } from './collections/RateLimitHits'
import { Testimonials } from './collections/Testimonials'
import { Tickets } from './collections/Tickets'
import { Users } from './collections/Users'
import { Branding } from './globals/Branding'
import { ContactDetails } from './globals/ContactDetails'
import { Footer } from './globals/Footer'
import { FormSettings } from './globals/FormSettings'
import { Header } from './globals/Header'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const blobEnabled = Boolean(process.env.BLOB_READ_WRITE_TOKEN)
const smtpPort = Number(process.env.SMTP_PORT || 587)

const ROUTED_COLLECTIONS = [
  'pages',
  'emirates',
  'activities',
  'dayTrips',
  'packages',
  'holidayStyles',
  'b2bServices',
  'guides',
  'blogPosts',
]

function getPreviewTargetUrl(collectionSlug: string | undefined, data: Record<string, unknown>): string {
  if (collectionSlug === 'pages') {
    return buildPageUrl(data as { isHomepage?: boolean | null; slug?: string | null; breadcrumbs?: Array<{ url?: string | null }> | null })
  }
  if (collectionSlug && typeof data.slug === 'string' && data.slug) {
    return buildCollectionUrl(collectionSlug, data.slug)
  }
  return '/'
}

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: 'light',
    avatar: {
      Component: '/components/admin/AdminAvatar#AdminAvatar',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    livePreview: {
      url: ({ data, collectionConfig }) => {
        const targetPath = getPreviewTargetUrl(
          collectionConfig?.slug,
          (data || {}) as Record<string, unknown>,
        )
        const secret = process.env.PREVIEW_SECRET || ''
        const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
        const params = new URLSearchParams({ path: targetPath, secret })
        return `${base}/api/preview?${params.toString()}`
      },
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 812 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
      collections: ROUTED_COLLECTIONS,
    },
    components: {
      beforeDashboard: ['/components/admin/AdminDashboard#AdminDashboard'],
      beforeLogin: ['/components/admin/AdminLoginTagline#AdminLoginTagline'],
      beforeNavLinks: ['/components/admin/AdminNavHeader#AdminNavHeader'],
      graphics: {
        Logo: '/components/admin/AdminLogo#AdminLogo',
        Icon: '/components/admin/AdminIcon#AdminIcon',
      },
    },
    dependencies: {
      vercelBlobClientUploadHandler: {
        type: 'component',
        path: '@payloadcms/storage-vercel-blob/client#VercelBlobClientUploadHandler',
      },
    },
  },
  collections: [
    Users,
    Media,
    Pages,
    Emirates,
    Activities,
    DayTrips,
    Packages,
    Tickets,
    HolidayStyles,
    Destinations,
    B2BServices,
    Adventures,
    Partners,
    Testimonials,
    Guides,
    BlogPosts,
    FAQs,
    Clients,
    Enquiries,
    RateLimitHits,
  ],
  globals: [
    Branding,
    Header,
    Footer,
    ContactDetails,
    SiteSettings,
    FormSettings,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    push:
      process.env.NODE_ENV !== 'production' &&
      !process.env.VITEST &&
      !process.env.PLAYWRIGHT_NO_PUSH,
    pool: {
      connectionString: (() => {
        const raw = process.env.DATABASE_URI || process.env.DATABASE_URL || ''
        if (!raw) return ''
        try {
          const url = new URL(raw)
          const mode = url.searchParams.get('sslmode')
          if (mode === 'require' || mode === 'prefer' || mode === 'verify-ca') {
            url.searchParams.set('sslmode', 'verify-full')
          }
          return url.toString()
        } catch {
          return raw
        }
      })(),
    },
  }),
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'no-reply@example.com',
        defaultFromName: process.env.EMAIL_FROM_NAME || 'AB Tours UAE',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: smtpPort,
          secure: smtpPort === 465,
          auth:
            process.env.SMTP_USER && process.env.SMTP_PASS
              ? {
                  user: process.env.SMTP_USER,
                  pass: process.env.SMTP_PASS,
                }
              : undefined,
        },
      })
    : undefined,
  sharp,
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        if (req.user) return true
        const secret = process.env.CRON_SECRET
        if (!secret) return false
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
  },
  plugins: [
    seoPlugin({
      collections: ROUTED_COLLECTIONS,
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }) => {
        const d = (doc || {}) as { title?: string; name?: string }
        const label = d.title || d.name || 'AB Tours UAE'
        return `${label} | AB Tours UAE`
      },
      generateDescription: ({ doc }) => {
        const d = (doc || {}) as {
          intro?: string
          shortDescription?: string
          summary?: string
        }
        return d.intro || d.shortDescription || d.summary || ''
      },
      generateImage: async ({ doc, req }) => {
        const d = (doc || {}) as { meta?: { image?: number | { id?: number } } }
        if (d.meta?.image) {
          return typeof d.meta.image === 'object'
            ? (d.meta.image.id ?? '')
            : d.meta.image
        }
        try {
          const branding = await req.payload.findGlobal({
            slug: 'branding',
            depth: 0,
            overrideAccess: true,
          })
          if (branding?.defaultSocialImage) {
            return typeof branding.defaultSocialImage === 'object'
              ? branding.defaultSocialImage.id
              : branding.defaultSocialImage
          }
        } catch {
          // Ignore if branding has no shareImage yet
        }
        return ''
      },
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'noindex',
          type: 'checkbox',
          label: 'No index (hide from search engines)',
          defaultValue: false,
        },
      ],
    }),
    redirectsPlugin({
      collections: ROUTED_COLLECTIONS,
      redirectTypes: ['301', '302'],
      overrides: {
        access: {
          read: isAdminOrEditor,
          create: isAdmin,
          update: isAdmin,
          delete: isAdmin,
        },
        admin: {
          group: 'Settings',
        },
      },
    }),
    nestedDocsPlugin({
      collections: ['pages'],
      generateLabel: (_, doc) => (typeof doc?.title === 'string' ? doc.title : ''),
      generateURL: (docs) =>
        docs.reduce((url, doc) => `${url}/${typeof doc?.slug === 'string' ? doc.slug : ''}`, ''),
    }),
    ...(blobEnabled
      ? [
          vercelBlobStorage({
            enabled: true,
            collections: {
              media: true,
            },
            token: process.env.BLOB_READ_WRITE_TOKEN,
            clientUploads: true,
          }),
        ]
      : []),
  ],
})
