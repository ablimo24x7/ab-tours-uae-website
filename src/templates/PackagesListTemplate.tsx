import { EnquiryBand } from '@/components/EnquiryBand'
import { PackageRows } from '@/components/PackageRows'
import { PageHero } from '@/components/PageHero'
import { IMG, img } from '@/content/static/media'
import type { PackageItem } from '@/content/types'

export function PackagesListTemplate({ packages }: { packages: PackageItem[] }) {
  return (
    <>
      <PageHero
        image={img(IMG.dunes, 'UAE Packages', 1800)}
        eyebrow="UAE Experiences"
        title="UAE Packages"
        lead="Packages in one emirate or across several, tailored to your dates, pace and budget."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: 'UAE Packages' },
        ]}
      />
      <section className="pad">
        <div className="wrap">
          <PackageRows packages={packages} />
        </div>
      </section>
      <EnquiryBand
        title="Prefer a route made from scratch?"
        description="Tell us the emirates you want to see and we’ll design it."
        defaultInterest="UAE package"
      />
    </>
  )
}
