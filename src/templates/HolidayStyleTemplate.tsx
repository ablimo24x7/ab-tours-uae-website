import { DestinationCard } from '@/components/DestinationCard'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FilterableListing } from '@/components/FilterableListing'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { PageHero } from '@/components/PageHero'
import { buildDestinationFilters } from '@/lib/listingFilters'
import type { DestinationItem, HolidayStyleItem } from '@/content/types'

interface HolidayStyleTemplateProps {
  style: HolidayStyleItem
  destinations: DestinationItem[]
  generalData?: GeneralBlockContextData
}

export function HolidayStyleTemplate({
  style,
  destinations,
  generalData,
}: HolidayStyleTemplateProps) {
  const sc = style.sectionControls
  const showDestinations = !sc?.destinations?.hidden
  const showEnquiry = !sc?.enquiryBand?.hidden
  const enquiryHeading =
    sc?.enquiryBand?.heading ||
    style.enquiryBandHeading ||
    `Ask about ${style.title.toLowerCase()}`
  const enquiryDesc =
    sc?.enquiryBand?.intro ||
    'Tell us where and when; we’ll send options that fit your budget.'

  const destFilters = buildDestinationFilters(destinations)

  return (
    <>
      <PageHero
        image={style.heroImage}
        eyebrow="International Outbound Holidays"
        title={style.title}
        lead={style.lead}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'International Holidays', href: '/international-holidays' },
          { label: style.title },
        ]}
      />
      {showDestinations ? (
        <section className="pad">
          <div className="wrap">
            {sc?.destinations?.heading ? (
              <div className="head rv">
                <h2>{sc.destinations.heading}</h2>
              </div>
            ) : null}
            <FilterableListing
              layout="cards"
              groups={destFilters.groups}
              items={destFilters.meta}
              showFilters={style.showFilters !== false}
            >
              {destinations.map((dest) => (
                <DestinationCard key={dest.slug} style={style} dest={dest} />
              ))}
            </FilterableListing>
            <p className="rv" style={{ color: 'var(--muted)', marginTop: '40px' }}>
              {style.disclaimerNote}
            </p>
          </div>
        </section>
      ) : null}
      {showEnquiry ? (
        <EnquiryBand
          title={enquiryHeading}
          description={enquiryDesc}
          defaultInterest={style.title}
        />
      ) : null}
      {generalData && style.extraSections?.length
        ? style.extraSections.map((block, idx) => (
            <GeneralBlockRenderer
              key={`extra-${idx}`}
              block={block}
              data={generalData}
            />
          ))
        : null}
    </>
  )
}
