import Image from 'next/image'
import React from 'react'
import { FAQList } from '@/components/FAQList'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { Ornament } from '@/components/Ornament'
import { PackageQuoteAside } from '@/components/PackageQuoteAside'
import { PageHero } from '@/components/PageHero'
import type { PackageItem } from '@/content/types'

export function PackageDetailTemplate({
  pkg,
  generalData,
}: {
  pkg: PackageItem
  generalData?: GeneralBlockContextData
}) {
  const sc = pkg.sectionControls
  const showSummary = !sc?.summary?.hidden
  const showItinerary = !sc?.itinerary?.hidden
  const showIncluded = !sc?.included?.hidden
  const showFaqs = !sc?.faqs?.hidden && pkg.faqs.length > 0

  return (
    <>
      <PageHero
        image={pkg.cardImage}
        eyebrow={`${pkg.days} days · ${pkg.style}`}
        title={pkg.title}
        lead={pkg.intro}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: 'Multi-City Packages', href: '/uae-experiences/multi-city-packages' },
          { label: pkg.title },
        ]}
      />
      <section className="pad">
        <div className="wrap detail">
          <div>
            {showSummary ? (
              <div className="rv">
                <Ornament />
                <div className="route" style={{ fontSize: '16px', marginTop: '22px' }}>
                  {pkg.route.map((stop, idx) => (
                    <React.Fragment key={`${stop}-${idx}`}>
                      {idx > 0 ? <i aria-hidden="true" /> : null}
                      <span>{stop}</span>
                    </React.Fragment>
                  ))}
                </div>
                <p style={{ fontSize: '18px', color: '#3C4A66', maxWidth: '680px' }}>
                  {pkg.summary}
                </p>
              </div>
            ) : null}
            {showItinerary ? (
              <div className="timeline">
                {pkg.itinerary.map((day, idx) => (
                  <div key={idx} className="day rv">
                    <span className="n">Day {idx + 1}</span>
                    <div>
                      <p className="place">{day.place}</p>
                      <h3>{day.title}</h3>
                      <p>{day.text}</p>
                      {day.image ? (
                        <div className="ph" style={{ position: 'relative' }}>
                          <Image
                            src={day.image.url}
                            alt={day.image.alt}
                            fill
                            sizes="(max-width: 980px) 100vw, 720px"
                            style={{ objectFit: 'cover' }}
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
            {showIncluded ? (
              <div className="inc rv">
                <div style={{ background: 'var(--tint-green)' }}>
                  <b>Included</b>
                  <ul>
                    {pkg.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ background: 'var(--sand)' }}>
                  <b>Shaped around you</b>
                  <ul>
                    {pkg.shapedAroundYou.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
            {pkg.pdfUrl ? (
              <p className="rv" style={{ marginTop: '28px' }}>
                <a
                  className="btn btn-line"
                  href={pkg.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={pkg.pdfLabel || true}
                >
                  Download itinerary (PDF)
                </a>
              </p>
            ) : null}
          </div>
          <PackageQuoteAside packageTitle={pkg.title} price={pkg.price} />
        </div>
      </section>
      {showFaqs ? (
        <FAQList
          title={sc?.faqs?.heading || 'About this package'}
          items={pkg.faqs}
        />
      ) : null}
      {generalData && pkg.extraSections?.length
        ? pkg.extraSections.map((block, idx) => (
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
