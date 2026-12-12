import Image from 'next/image'
import React from 'react'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FAQList } from '@/components/FAQList'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import { QuoteAside } from '@/components/QuoteAside'
import type { DayTripItem } from '@/content/types'

export function DayTripDetailTemplate({
  trip,
  generalData,
}: {
  trip: DayTripItem
  generalData?: GeneralBlockContextData
}) {
  const sc = trip.sectionControls
  const hasPrice = Boolean(
    trip.price?.amountAED || trip.price?.priceType === 'on_request',
  )
  const hasFacts = Boolean(
    trip.durationAndTransport || trip.pickupNote || trip.emirateName || hasPrice,
  )
  const showFacts = !sc?.keyFacts?.hidden && hasFacts
  const hasHighlights = trip.highlights.length > 0
  const hasIncluded = trip.included.length > 0
  const showHighlights =
    !sc?.highlightsAndIncluded?.hidden && (hasHighlights || hasIncluded)
  const showGallery = !sc?.gallery?.hidden && trip.gallery.length > 0
  const showFaqs = !sc?.faqs?.hidden && trip.faqs.length > 0
  const showEnquiry = !sc?.enquiryBand?.hidden

  const factsCount =
    (trip.durationAndTransport ? 1 : 0) +
    (trip.pickupNote ? 1 : 0) +
    (trip.emirateName ? 1 : 0) +
    (hasPrice ? 1 : 0)

  return (
    <>
      <PageHero
        image={trip.cardImage}
        eyebrow={`${trip.emirateName} · Day Trip`}
        title={trip.title}
        lead={trip.shortDescription || undefined}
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
      <section className="pad">
        <div className="wrap detail">
          <div>
            {showFacts ? (
              <div
                className="facts c7facts rv"
                style={{ '--n': factsCount } as React.CSSProperties}
              >
                {trip.durationAndTransport ? (
                  <div>
                    <span>Duration</span>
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
                {hasPrice ? (
                  <div>
                    <span>Price</span>
                    <b>
                      <PriceDisplay price={trip.price} />
                    </b>
                  </div>
                ) : null}
              </div>
            ) : null}

            {showHighlights ? (
              <div className="inc rv c7inc">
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
            ) : null}

            {showGallery ? (
              <div className="grid-2 rv" style={{ marginTop: '36px' }}>
                {trip.gallery.map((photo, idx) => (
                  <div
                    key={idx}
                    className="ph wide"
                    style={{ position: 'relative' }}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 600px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <QuoteAside
            interestedIn={`Day trip: ${trip.title}`}
            price={trip.price}
          />
        </div>
      </section>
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
