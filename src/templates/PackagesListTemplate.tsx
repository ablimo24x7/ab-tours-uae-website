import { EnquiryBand } from '@/components/EnquiryBand'
import { FilterableListing } from '@/components/FilterableListing'
import { PackageRows } from '@/components/PackageRows'
import { PageHero } from '@/components/PageHero'
import { IMG, img } from '@/content/static/media'
import type { PackageItem } from '@/content/types'
import { buildPackageFilters } from '@/lib/listingFilters'

export function PackagesListTemplate({ packages }: { packages: PackageItem[] }) {
  const pkgFilters = buildPackageFilters(packages)
  return (
    <>
      <PageHero
        image={img(IMG.dunes, 'UAE Packages', 1800)}
        eyebrow="UAE Experiences"
        title="UAE Packages"
        lead="Seamless UAE packages connecting iconic cities, desert escapes, and coastal retreats—personalized to your schedule,pace, and budget."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: 'UAE Packages' },
        ]}
      />
      <section className="pad">
        <div className="wrap">
          <FilterableListing
            layout="rows"
            groups={pkgFilters.groups}
            items={pkgFilters.meta}
          >
            <PackageRows packages={packages} />
          </FilterableListing>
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
