import Image from 'next/image'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FAQList } from '@/components/FAQList'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import type { DayTripItem } from '@/content/types'

export function DayTripDetailTemplate({
  trip,
  generalData,
}: {
  trip: DayTripItem
  generalData?: GeneralBlockContextData
}) {
  const sc = trip.sectionControls
  const showFacts = !sc?.keyFacts?.hidden
  const showHighlights = !sc?.highlightsAndIncluded?.hidden
  const showGallery = !sc?.gallery?.hidden && trip.gallery.length > 0
  const showFaqs = !sc?.faqs?.hidden && trip.faqs.length > 0
  const showEnquiry = !sc?.enquiryBand?.hidden

  return (
    <>
      <PageHero
        image={trip.cardImage}
        eyebrow={`${trip.emirateName} · Day Trip`}
        title={trip.title}
        lead={trip.shortDescription}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: 'Day Trips', href: '/uae-experiences/day-trips' },
          { label: trip.title },
        ]}
        ctas={[
          {
            label: 'Request a quote',
            quoteItem: `Day trip: ${trip.title}`,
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
              <div>
                <span>Duration &amp; transport</span>
                <b>{trip.durationAndTransport}</b>
              </div>
              <div>
                <span>Pickup</span>
                <b>{trip.pickupNote}</b>
              </div>
              <div>
                <span>Emirate</span>
                <b>{trip.emirateName}</b>
              </div>
              <div>
                <span>Price</span>
                <b>
                  <PriceDisplay price={trip.price} />
                </b>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      {showHighlights ? (
        <section className="pad-s">
          <div className="wrap">
            <div className="inc rv">
              <div style={{ background: 'var(--tint-green)' }}>
                <b>Highlights</b>
                <ul>
                  {trip.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div style={{ background: 'var(--sand)' }}>
                <b>Included</b>
                <ul>
                  {trip.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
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
          title={sc?.faqs?.heading || 'About this day trip'}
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
          defaultInterest={`Day trip: ${trip.title}`}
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
