import Image from 'next/image'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FAQList } from '@/components/FAQList'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import type { ActivityItem, DayTripItem } from '@/content/types'

export function DayTripDetailTemplate({
  trip,
  kind = 'dayTrip',
  generalData,
}: {
  trip: DayTripItem | ActivityItem
  kind?: 'dayTrip' | 'activity'
  generalData?: GeneralBlockContextData
}) {
  const isActivity = kind === 'activity'
  const sc = trip.sectionControls
  const hasFacts = Boolean(
    trip.durationAndTransport ||
      trip.pickupNote ||
      trip.emirateName ||
      trip.price?.amountAED ||
      trip.price?.priceType === 'on_request',
  )
  const showFacts = !sc?.keyFacts?.hidden && hasFacts
  const hasHighlights = trip.highlights.length > 0
  const hasIncluded = trip.included.length > 0
  const showHighlights =
    !sc?.highlightsAndIncluded?.hidden && (hasHighlights || hasIncluded)
  const ticketTypes = 'ticketTypes' in trip ? trip.ticketTypes : []
  const goodToKnow = 'goodToKnow' in trip ? trip.goodToKnow : []
  const showGallery = !sc?.gallery?.hidden && trip.gallery.length > 0
  const showFaqs = !sc?.faqs?.hidden && trip.faqs.length > 0
  const showEnquiry = !sc?.enquiryBand?.hidden

  const listLabel = isActivity ? 'Activities' : 'Day Trips'
  const listHref = isActivity
    ? '/uae-experiences/activities'
    : '/uae-experiences/day-trips'
  const quotePrefix = isActivity ? 'Activity' : 'Day trip'
  const eyebrowCategory =
    isActivity && 'category' in trip && trip.category ? ` · ${trip.category}` : ''

  return (
    <>
      <PageHero
        image={trip.cardImage}
        eyebrow={`${trip.emirateName}${eyebrowCategory} · ${isActivity ? 'Activity' : 'Day Trip'}`}
        title={trip.title}
        lead={trip.shortDescription || undefined}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: listLabel, href: listHref },
          { label: trip.title },
        ]}
        ctas={[
          {
            label: 'Request a quote',
            quoteItem: `${quotePrefix}: ${trip.title}`,
            variant: 'green',
          },
          {
            label: 'Book a consultation',
            href: '/contact/consultation-request',
            variant: 'ghost',
          },
        ]}
      />
      {showFacts ? (
        <section className="pad-s">
          <div className="wrap">
            <div className="facts rv">
              {trip.durationAndTransport ? (
                <div>
                  <span>{isActivity ? 'Duration' : 'Duration & transport'}</span>
                  <b>{trip.durationAndTransport}</b>
                </div>
              ) : null}
              {trip.pickupNote ? (
                <div>
                  <span>Pickup</span>
                  <b>{trip.pickupNote}</b>
                </div>
              ) : null}
              {trip.emirateName ? (
                <div>
                  <span>Emirate</span>
                  <b>{trip.emirateName}</b>
                </div>
              ) : null}
              {trip.price?.amountAED || trip.price?.priceType === 'on_request' ? (
                <div>
                  <span>Price</span>
                  <b>
                    <PriceDisplay price={trip.price} />
                  </b>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
      {showHighlights ? (
        <section className="pad-s">
          <div className="wrap">
            <div className="inc rv">
              {hasHighlights ? (
                <div style={{ background: 'var(--tint-green)' }}>
                  <b>Highlights</b>
                  <ul>
                    {trip.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {hasIncluded ? (
                <div style={{ background: 'var(--sand)' }}>
                  <b>Included</b>
                  <ul>
                    {trip.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
      {ticketTypes.length > 0 || goodToKnow.length > 0 ? (
        <section className="pad-s">
          <div className="wrap">
            <div className="inc rv">
              {ticketTypes.length > 0 ? (
                <div style={{ background: 'var(--tint-blue)' }}>
                  <b>Ticket / option types</b>
                  <ul>
                    {ticketTypes.map((t) => (
                      <li key={t.name}>
                        {t.name}
                        {t.description ? ` — ${t.description}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {goodToKnow.length > 0 ? (
                <div style={{ background: 'var(--sand)' }}>
                  <b>Good to know</b>
                  <ul>
                    {goodToKnow.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
      {showGallery ? (
        <section className="pad-s">
          <div className="wrap">
            <div className="cards">
              {trip.gallery.map((photo, idx) => (
                <div key={idx} className="card rv">
                  <div className="ph wide" style={{ position: 'relative' }}>
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 600px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {showFaqs ? (
        <FAQList
          title={
            sc?.faqs?.heading ||
            (isActivity ? 'About this activity' : 'About this day trip')
          }
          items={trip.faqs}
        />
      ) : null}
      {showEnquiry ? (
        <EnquiryBand
          title={sc?.enquiryBand?.heading || `Plan ${trip.title}`}
          description={
            sc?.enquiryBand?.intro ||
            'A travel designer replies with availability and a tailored quote.'
          }
          defaultInterest={`${quotePrefix}: ${trip.title}`}
        />
      ) : null}
      {generalData && trip.extraSections?.length
        ? trip.extraSections.map((block, idx) => (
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
