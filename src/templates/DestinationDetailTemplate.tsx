import Image from 'next/image'
import { EnquiryBand } from '@/components/EnquiryBand'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import type { DestinationItem, HolidayStyleItem } from '@/content/types'

interface DestinationDetailTemplateProps {
  style: HolidayStyleItem
  destination: DestinationItem
}

export function DestinationDetailTemplate({
  style,
  destination,
}: DestinationDetailTemplateProps) {
  const included = destination.included || []
  const gallery = destination.gallery || []
  const hasFacts =
    Boolean(destination.tripLength) ||
    Boolean(destination.bestSeason) ||
    Boolean(destination.visaNote) ||
    Boolean(destination.price)

  return (
    <>
      <PageHero
        image={destination.cardImage}
        eyebrow={style.title}
        title={destination.name}
        lead={destination.shortDescription || undefined}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'International Holidays', href: '/international-holidays' },
          { label: style.title, href: `/international-holidays/${style.slug}` },
          { label: destination.name },
        ]}
      />
      <section className="pad">
        <div className="wrap">
          {destination.longDescription ? (
            <div className="prose rv" style={{ marginBottom: '36px' }}>
              <p style={{ whiteSpace: 'pre-line' }}>{destination.longDescription}</p>
            </div>
          ) : null}
          {hasFacts ? (
            <div className="facts rv">
              {destination.tripLength ? (
                <div>
                  <span>Duration</span>
                  <b>{destination.tripLength}</b>
                </div>
              ) : null}
              {destination.bestSeason ? (
                <div>
                  <span>Best season</span>
                  <b>{destination.bestSeason}</b>
                </div>
              ) : null}
              {destination.visaNote ? (
                <div>
                  <span>Visa note</span>
                  <b>{destination.visaNote}</b>
                </div>
              ) : null}
              <div>
                <span>Price</span>
                <b>
                  <PriceDisplay
                    price={destination.price || { priceType: 'on_request' }}
                  />
                </b>
              </div>
            </div>
          ) : null}
          {included.length > 0 ? (
            <div className="inc rv" style={{ marginTop: '48px' }}>
              <div style={{ background: 'var(--tint-green)' }}>
                <b>What’s included</b>
                <ul>
                  {included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
          {gallery.length > 0 ? (
            <div className="grid-2 rv" style={{ marginTop: '48px' }}>
              {gallery.map((img, i) => (
                <div
                  key={`${img.url}-${i}`}
                  className="ph wide"
                  style={{ position: 'relative' }}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 980px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>
      <EnquiryBand
        title={`Ask about ${destination.name}`}
        description="Tell us your travel dates and group size; we will tailor the itinerary to match."
        defaultInterest={`${style.title}: ${destination.name}`}
      />
    </>
  )
}
