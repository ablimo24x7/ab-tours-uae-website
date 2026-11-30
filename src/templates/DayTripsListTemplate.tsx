import Image from 'next/image'
import Link from 'next/link'
import { AdventuresRail } from '@/components/AdventuresRail'
import { ArrowIcon } from '@/components/ArrowIcon'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FilterableListing } from '@/components/FilterableListing'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import { IMG, V, img } from '@/content/static/media'
import { buildDayTripFilters } from '@/lib/listingFilters'
import type { AdventureItem, DayTripItem } from '@/content/types'

interface DayTripsListTemplateProps {
  dayTrips: DayTripItem[]
  adventures: AdventureItem[]
}

export function DayTripsListTemplate({ dayTrips, adventures }: DayTripsListTemplateProps) {
  const tripFilters = buildDayTripFilters(dayTrips)
  return (
    <>
      <PageHero
        image={img(IMG.buggy, 'UAE Day Trips', 1800)}
        videoUrl={V('35309672/14959728_1280_720_25fps')}
        eyebrow="UAE Experiences"
        title="Day Trips"
        lead="Full days out from Dubai with a guide and private transport — the easiest way to see more of the Emirates."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: 'Day Trips' },
        ]}
      />
      <section className="pad">
        <div className="wrap">
          <FilterableListing
            layout="cards"
            groups={tripFilters.groups}
            items={tripFilters.meta}
          >
            {dayTrips.map((trip) => (
              <div key={trip.slug} className="card rv">
                <Link
                  href={`/uae-experiences/day-trips/${trip.slug}`}
                  style={{ display: 'contents' }}
                >
                  <div className="ph wide" style={{ position: 'relative' }}>
                    <Image
                      src={trip.cardImage.url}
                      alt={trip.cardImage.alt}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <span className="tag">{trip.emirateName}</span>
                  </div>
                </Link>
                <span className="meta">
                  {trip.durationAndTransport ? `${trip.durationAndTransport} · ` : ''}
                  <PriceDisplay price={trip.price} />
                </span>
                <h3>
                  <Link
                    href={`/uae-experiences/day-trips/${trip.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    {trip.title}
                  </Link>
                </h3>
                <p>{trip.shortDescription}</p>
                <div className="actions">
                  <button
                    type="button"
                    className="link"
                    data-quote={`Day trip: ${trip.title}`}
                  >
                    Request a quote <ArrowIcon />
                  </button>
                </div>
              </div>
            ))}
          </FilterableListing>
        </div>
      </section>
      <AdventuresRail heading="Go big. The UAE does." items={adventures} light />
      <EnquiryBand
        title="Planning several days out?"
        description="We can link day trips into one smooth plan."
        defaultInterest="Day trips"
      />
    </>
  )
}
