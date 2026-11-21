import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { AdventuresRail } from '@/components/AdventuresRail'
import { ArrowIcon } from '@/components/ArrowIcon'
import {
  ConsultationForm,
  PartnerEnquiryForm,
  ThreeStepQuoteForm,
} from '@/components/ContactForms'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FAQList } from '@/components/FAQList'
import { Ornament } from '@/components/Ornament'
import { OverviewTemplate } from '@/components/OverviewTemplate'
import { PackageQuoteAside } from '@/components/PackageQuoteAside'
import { PackageRows } from '@/components/PackageRows'
import { PageHero } from '@/components/PageHero'
import { PlainHero } from '@/components/PlainHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import { type AnyBlock, RenderBlocks } from '@/components/RenderBlocks'
import {
  getAdventures,
  getAllCMSPageSegments,
  getB2BService,
  getB2BServices,
  getBlogPost,
  getBlogPosts,
  getDayTrip,
  getDayTrips,
  getDestinations,
  getEmirate,
  getEmirates,
  getFAQGroups,
  getGuide,
  getGuides,
  getHolidayStyle,
  getHolidayStyles,
  getHomepage,
  getHomepagePageFromCMS,
  getHomepagePartners,
  getOverviewPage,
  getPackage,
  getPackages,
  getPageByPathFromCMS,
  getPartners,
  getSiteData,
  getTestimonials,
  getTickets,
} from '@/content'
import { IMG, V, img } from '@/content/static/media'
import type { PartnerItem } from '@/content/types'

export const dynamicParams = true

export async function generateStaticParams() {
  const cmsPaths = await getAllCMSPageSegments()
  const staticPaths: string[][] = [
    [],
    ['uae-experiences'],
    ...getEmirates().map((e) => ['uae-experiences', e.slug]),
    ['uae-experiences', 'day-trips'],
    ...getDayTrips().map((t) => ['uae-experiences', 'day-trips', t.slug]),
    ['uae-experiences', 'multi-city-packages'],
    ...getPackages().map((p) => ['uae-experiences', 'multi-city-packages', p.slug]),
    ['uae-experiences', 'attraction-tickets'],
    ['international-holidays'],
    ...getHolidayStyles().map((s) => ['international-holidays', s.slug]),
    ['international-holidays', 'bespoke-itineraries'],
    ['b2b-corporate'],
    ...getB2BServices().map((s) => ['b2b-corporate', s.slug]),
    ['about'],
    ['about', 'company-profile'],
    ['about', 'why-ab-tours'],
    ['about', 'strategic-partners'],
    ['about', 'testimonials'],
    ['resources'],
    ['resources', 'travel-guides'],
    ...getGuides().map((g) => ['resources', 'travel-guides', g.slug]),
    ['resources', 'blog'],
    ...getBlogPosts().map((p) => ['resources', 'blog', p.slug]),
    ['resources', 'faqs'],
    ['contact'],
    ['contact', 'request-a-quote'],
    ['contact', 'consultation-request'],
    ['contact', 'partner-enquiries'],
    ['privacy-policy'],
    ['terms'],
  ]

  const seen = new Set<string>()
  const combined: Array<{ segments: string[] }> = []
  for (const segs of [...cmsPaths, ...staticPaths]) {
    const key = segs.join('/')
    if (!seen.has(key)) {
      seen.add(key)
      combined.push({ segments: segs })
    }
  }
  return combined
}

function getRenderData() {
  const dayTrips = getDayTrips()
  const packages = getPackages()
  const adventures = getAdventures()
  const holidayStyles = getHolidayStyles()
  const destinations = getDestinations()
  const emirates = getEmirates()
  const b2bServices = getB2BServices()
  const guides = getGuides()
  const tickets = getTickets()
  const partners = getPartners()
  const testimonials = getTestimonials()
  const blogPosts = getBlogPosts()
  const faqGroups = getFAQGroups()
  const siteData = getSiteData()

  return {
    dayTrips,
    packages,
    adventures,
    holidayStyles,
    destinations,
    emirates,
    b2bServices,
    partners: getHomepagePartners(),
    guides,
    general: {
      dayTrips,
      packages,
      tickets,
      guides,
      destinations,
      adventures,
      partners,
      testimonials,
      blogPosts,
      faqGroups,
      siteData,
    },
  }
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ segments?: string[] }>
}) {
  const { segments = [] } = await params
  const renderData = getRenderData()

  // 1. Homepage
  if (segments.length === 0) {
    const cmsHome = await getHomepagePageFromCMS()
    const blocks = (
      cmsHome?.layout && cmsHome.layout.length > 0 ? cmsHome.layout : getHomepage()
    ) as AnyBlock[]
    return (
      <div className="is-home">
        <RenderBlocks blocks={blocks} data={renderData} />
      </div>
    )
  }

  // 2. CMS Page by full nested path
  const cmsPage = await getPageByPathFromCMS(segments)
  if (cmsPage && Array.isArray(cmsPage.layout) && cmsPage.layout.length > 0) {
    return <RenderBlocks blocks={cmsPage.layout as AnyBlock[]} data={renderData} />
  }

  // 3. Typed routes & static fallbacks
  const [a, b, c] = segments

  if (a === 'uae-experiences') {
    if (!b) {
      const page = getOverviewPage('uae-experiences')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'day-trips') {
      if (!c) {
        const dayTrips = getDayTrips()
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
                <div className="cards">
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
                      <span className="meta">{trip.availabilityLabel}</span>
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
                </div>
              </div>
            </section>
            <AdventuresRail heading="Go big. The UAE does." items={getAdventures()} light />
            <EnquiryBand
              title="Planning several days out?"
              description="We can link day trips into one smooth plan."
              defaultInterest="Day trips"
            />
          </>
        )
      }
      const trip = getDayTrip(c)
      if (!trip) notFound()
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
          {trip.gallery.length > 0 ? (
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
          {trip.faqs.length > 0 ? (
            <FAQList title="About this day trip" items={trip.faqs} />
          ) : null}
          <EnquiryBand
            title={`Plan ${trip.title}`}
            description="A travel designer replies with availability and a tailored quote."
            defaultInterest={`Day trip: ${trip.title}`}
          />
        </>
      )
    }

    if (b === 'multi-city-packages') {
      if (!c) {
        return (
          <>
            <PageHero
              image={img(IMG.dunes, 'Multi-City Packages', 1800)}
              eyebrow="UAE Experiences"
              title="Multi-City Packages"
              lead="Routes across two or more emirates, tailored to your dates, pace and budget."
              crumbs={[
                { label: 'Home', href: '/' },
                { label: 'UAE Experiences', href: '/uae-experiences' },
                { label: 'Multi-City Packages' },
              ]}
            />
            <section className="pad">
              <div className="wrap">
                <PackageRows packages={getPackages()} />
              </div>
            </section>
            <EnquiryBand
              title="Prefer a route made from scratch?"
              description="Tell us the emirates you want to see and we’ll design it."
              defaultInterest="Multi-city package"
            />
          </>
        )
      }
      const pkg = getPackage(c)
      if (!pkg) notFound()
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
              </div>
              <PackageQuoteAside packageTitle={pkg.title} price={pkg.price} />
            </div>
          </section>
          <FAQList title="About this package" items={pkg.faqs} />
        </>
      )
    }

    if (b === 'attraction-tickets' && !c) {
      const tickets = getTickets()
      return (
        <>
          <PageHero
            image={img(IMG.frame, 'Attraction Tickets', 1800)}
            eyebrow="UAE Experiences"
            title="Attraction Tickets"
            lead="Tickets for the UAE’s best-known attractions, arranged by our team — on their own or as part of your trip."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'UAE Experiences', href: '/uae-experiences' },
              { label: 'Attraction Tickets' },
            ]}
          />
          <section className="pad">
            <div className="wrap">
              <div className="cards">
                {tickets.map((ticket) => (
                  <div key={ticket.slug} className="card rv">
                    <div className="ph wide" style={{ position: 'relative' }}>
                      <Image
                        src={ticket.cardImage.url}
                        alt={ticket.cardImage.alt}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                      <span className="tag">{ticket.emirate}</span>
                    </div>
                    <span className="meta">{ticket.metaLabel}</span>
                    <h3>{ticket.title}</h3>
                    <div className="actions">
                      <button
                        type="button"
                        className="link"
                        data-quote={`Tickets: ${ticket.title}`}
                      >
                        Request a quote <ArrowIcon />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="rv" style={{ color: 'var(--muted)', marginTop: '40px' }}>
                Ticket requests are confirmed by our team with dates, times and the best
                combination for your group.
              </p>
            </div>
          </section>
          <AdventuresRail heading="Go big. The UAE does." items={getAdventures()} light />
        </>
      )
    }

    if (!c) {
      const emirate = getEmirate(b)
      if (!emirate) notFound()
      const trips = getDayTrips({ emirate: b })
      const pkgs = getPackages({ emirateName: emirate.name })
      const tks = getTickets({ emirateName: emirate.name })
      return (
        <>
          <PageHero
            image={emirate.heroImage}
            videoUrl={emirate.videoUrl}
            eyebrow="UAE Experiences"
            title={emirate.name}
            lead={emirate.tagline}
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'UAE Experiences', href: '/uae-experiences' },
              { label: emirate.name },
            ]}
            ctas={[
              {
                label: 'Request a quote',
                quoteItem: `${emirate.name} experience`,
                variant: 'green',
              },
              {
                label: 'Book a consultation',
                href: '/contact/consultation-request',
                variant: 'ghost',
              },
            ]}
          />
          <nav className="jump" aria-label="On this page">
            <div className="wrap">
              <a href="#story">The story</a>
              {trips.length > 0 ? <a href="#trips">Day trips</a> : null}
              {pkgs.length > 0 ? <a href="#packages">Packages</a> : null}
              {tks.length > 0 ? <a href="#tickets">Tickets</a> : null}
              <a href="#know">Good to know</a>
              <a href="#faq">FAQs</a>
            </div>
          </nav>
          <section className="pad" id="story">
            <div className="wrap editorial">
              <div className="rv">
                <Ornament />
                <h2>{emirate.name}, our way</h2>
                {emirate.storyParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="img rv" style={{ position: 'relative' }}>
                <Image
                  src={emirate.secondaryImage.url}
                  alt={emirate.secondaryImage.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </section>
          <AdventuresRail
            heading={`Thrills in ${emirate.name}`}
            items={getAdventures({ emirate: b })}
          />
          {trips.length > 0 ? (
            <section className="pad-s bg-sand" id="trips" style={{ padding: '100px 0' }}>
              <div className="wrap">
                <div className="head rv">
                  <h2>Day trips in {emirate.name}</h2>
                  <Link className="link" href="/uae-experiences/day-trips">
                    All day trips <ArrowIcon />
                  </Link>
                </div>
                <div className="cards">
                  {trips.map((trip) => (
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
                          <span className="tag">Day trip</span>
                        </div>
                      </Link>
                      <span className="meta">{emirate.name}</span>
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
                </div>
              </div>
            </section>
          ) : null}
          {pkgs.length > 0 ? (
            <section className="pad" id="packages">
              <div className="wrap">
                <div className="head rv">
                  <h2>Packages including {emirate.name}</h2>
                </div>
                <PackageRows packages={pkgs.slice(0, 2)} />
              </div>
            </section>
          ) : null}
          {tks.length > 0 ? (
            <section className="pad-s" id="tickets">
              <div className="wrap">
                <div className="head rv">
                  <h2>Attraction tickets in {emirate.name}</h2>
                  <Link className="link" href="/uae-experiences/attraction-tickets">
                    All tickets <ArrowIcon />
                  </Link>
                </div>
                <div className="cards">
                  {tks.slice(0, 3).map((ticket) => (
                    <div key={ticket.slug} className="card rv">
                      <div className="ph wide" style={{ position: 'relative' }}>
                        <Image
                          src={ticket.cardImage.url}
                          alt={ticket.cardImage.alt}
                          fill
                          sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
                          style={{ objectFit: 'cover' }}
                        />
                        <span className="tag">Tickets</span>
                      </div>
                      <span className="meta">{ticket.emirate}</span>
                      <h3>{ticket.title}</h3>
                      <div className="actions">
                        <button
                          type="button"
                          className="link"
                          data-quote={`Tickets: ${ticket.title}`}
                        >
                          Request a quote <ArrowIcon />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : null}
          <section className="pad-s" id="know">
            <div className="wrap">
              <div className="facts rv">
                <div>
                  <span>Best time</span>
                  <b>{emirate.bestTime}</b>
                </div>
                <div>
                  <span>Getting there</span>
                  <b>{emirate.gettingThere}</b>
                </div>
                <div>
                  <span>Visa</span>
                  <b>{emirate.visaNote}</b>
                </div>
                <div>
                  <span>Transfers</span>
                  <b>{emirate.transfersNote}</b>
                </div>
              </div>
            </div>
          </section>
          <div id="faq">
            <FAQList title={`${emirate.name} — your questions`} items={emirate.faqs} />
          </div>
          <EnquiryBand
            title={`Plan your ${emirate.name} experience`}
            description="A travel designer replies with ideas and a quote."
            defaultInterest={emirate.name}
          />
        </>
      )
    }
  }

  if (a === 'international-holidays' && !c) {
    if (!b) {
      const page = getOverviewPage('international-holidays')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'bespoke-itineraries') {
      const steps = [
        { title: 'Consultation', text: 'A conversation about what you love.' },
        { title: 'First draft', text: 'A route, hotels and experiences.' },
        { title: 'Refine', text: 'We adjust until it feels right.' },
        { title: 'Travel', text: 'Every detail arranged and supported.' },
      ]
      return (
        <>
          <PageHero
            image={img(IMG.map, 'Bespoke Itineraries', 1800)}
            eyebrow="International Outbound Holidays"
            title="Bespoke Itineraries"
            lead="A holiday designed from a blank page — around your dates, interests and budget."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'International Holidays', href: '/international-holidays' },
              { label: 'Bespoke Itineraries' },
            ]}
            ctas={[
              {
                label: 'Book a consultation',
                href: '/contact/consultation-request',
                variant: 'green',
              },
            ]}
          />
          <section className="pad">
            <div className="wrap">
              <div className="head rv">
                <h2>How a bespoke trip comes together</h2>
              </div>
              <div className="steps rv">
                {steps.map((s) => (
                  <div key={s.title}>
                    <b>{s.title}</b>
                    <span>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <EnquiryBand
            title="Start your bespoke itinerary"
            description="Share a few ideas and a travel designer will be in touch."
            defaultInterest="Bespoke itinerary"
          />
        </>
      )
    }
    const style = getHolidayStyle(b)
    if (!style) notFound()
    const dests = getDestinations({ styleSlug: b })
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
        <section className="pad">
          <div className="wrap">
            <div className="cards">
              {dests.map((dest) => (
                <div key={dest.slug} className="card rv">
                  <div className="ph wide" style={{ position: 'relative' }}>
                    <Image
                      src={dest.cardImage.url}
                      alt={dest.cardImage.alt}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <span className="tag">{style.title}</span>
                  </div>
                  <span className="meta">{dest.cardNote}</span>
                  <h3>{dest.name}</h3>
                  <p>{dest.shortDescription}</p>
                  <div className="actions">
                    <button
                      type="button"
                      className="link"
                      data-quote={`${style.title}: ${dest.name}`}
                    >
                      Request a quote <ArrowIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="rv" style={{ color: 'var(--muted)', marginTop: '40px' }}>
              {style.disclaimerNote}
            </p>
          </div>
        </section>
        <EnquiryBand
          title={`Ask about ${style.title.toLowerCase()}`}
          description="Tell us where and when; we’ll send options that fit your budget."
          defaultInterest={style.title}
        />
      </>
    )
  }

  if (a === 'b2b-corporate' && !c) {
    if (!b) {
      const page = getOverviewPage('b2b-corporate')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    const service = getB2BService(b)
    if (!service) notFound()
    const steps = [
      { title: 'Brief', text: 'Your requirements, dates and volumes.' },
      { title: 'Proposal', text: 'Rates, options and timeline.' },
      { title: 'Delivery', text: 'Our team on the ground.' },
      { title: 'Review', text: 'Reporting and feedback.' },
    ]
    return (
      <>
        <PageHero
          image={service.heroImage}
          eyebrow="B2B & Corporate Solutions"
          title={service.title}
          lead={service.lead}
          crumbs={[
            { label: 'Home', href: '/' },
            { label: 'B2B & Corporate', href: '/b2b-corporate' },
            { label: service.title },
          ]}
          ctas={[
            { label: 'Request a proposal', quoteItem: service.title, variant: 'green' },
            {
              label: 'Partner enquiries',
              href: '/contact/partner-enquiries',
              variant: 'ghost',
            },
          ]}
        />
        <section className="pad">
          <div className="wrap editorial">
            <div className="rv">
              <Ornament />
              <h2>What we handle</h2>
              <p>{service.description}</p>
              <ul>
                {service.whatWeHandle.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {service.externalLinkLabel ? (
                <a
                  className="btn btn-line"
                  href={service.externalLinkHref || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-toast={service.externalLinkToast}
                >
                  {service.externalLinkLabel}
                </a>
              ) : null}
            </div>
            <div className="img rv" style={{ position: 'relative' }}>
              <Image
                src={service.secondaryImage.url}
                alt={service.secondaryImage.alt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </section>
        <section className="pad-s bg-sand" style={{ padding: '100px 0' }}>
          <div className="wrap">
            <div className="head rv">
              <h2>How we work</h2>
            </div>
            <div className="steps rv">
              {steps.map((s) => (
                <div key={s.title}>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <EnquiryBand
          title={`Talk to us about ${service.title}`}
          description="Share your brief; we reply with a proposal."
          defaultInterest={service.title}
        />
      </>
    )
  }

  if (a === 'about' && !c) {
    if (!b) {
      const page = getOverviewPage('about')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'company-profile') {
      return (
        <>
          <PageHero
            image={img(IMG.coffee, 'Company Profile', 1800)}
            eyebrow="About AB Tours UAE"
            title="Company Profile"
            lead="The destination management company of AB Group, based in the UAE."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Company Profile' },
            ]}
          />
          <section className="pad">
            <div className="wrap editorial">
              <div className="rv">
                <Ornament />
                <h2>Who we are</h2>
                <p>[Company story from the CMS: founding, team, licences and what we do.]</p>
                <p>[Second paragraph: our place in AB Group alongside AB Transport.]</p>
                <a
                  className="btn btn-line"
                  href="#download-company-profile"
                  data-toast="Downloads the company profile PDF."
                >
                  Download company profile (PDF)
                </a>
              </div>
              <div className="img rv" style={{ position: 'relative' }}>
                <Image
                  src={img(IMG.creek, 'Dubai Creek', 1100).url}
                  alt="Dubai Creek"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </section>
          <section className="pad-s">
            <div className="wrap">
              <div className="facts rv">
                <div>
                  <span>Founded</span>
                  <b>[Year]</b>
                </div>
                <div>
                  <span>Licences</span>
                  <b>[UAE licences]</b>
                </div>
                <div>
                  <span>Team</span>
                  <b>[Size]</b>
                </div>
                <div>
                  <span>Group</span>
                  <b>AB Group</b>
                </div>
              </div>
            </div>
          </section>
          <section className="pad-s">
            <div className="wrap">
              <div className="head rv">
                <h2>Part of AB Group</h2>
              </div>
              <div className="cards">
                <div className="box rv">
                  <h3>AB Tours UAE</h3>
                  <p>Destination management, holidays and B2B services.</p>
                </div>
                <div className="box rv">
                  <h3>AB Transport</h3>
                  <p>Chauffeur, airport and group transport (ab.limo).</p>
                </div>
                <div className="box rv">
                  <h3>AB Group</h3>
                  <p>[Group description]</p>
                </div>
              </div>
            </div>
          </section>
        </>
      )
    }
    if (b === 'why-ab-tours') {
      const reasons = [
        { title: 'A local team', text: 'Planned and guided by people based in the UAE.' },
        { title: 'Licensed DMC', text: '[UAE tourism licences].' },
        { title: 'Own transport', text: 'Transfers by our sister company AB Transport.' },
        { title: 'One contact', text: 'A travel designer from first message to last transfer.' },
        { title: 'Tailored, not off a shelf', text: 'Every package adjusted to you.' },
        { title: 'Business ready', text: 'DMC, MICE, visa and corporate support.' },
      ]
      return (
        <>
          <PlainHero
            eyebrow="About AB Tours UAE"
            title="Why AB Tours"
            lead="Six reasons guests and partners choose us."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Why AB Tours' },
            ]}
          />
          <section className="pad">
            <div className="wrap">
              <div className="cards">
                {reasons.map((r, idx) => (
                  <div key={r.title} className="box rv">
                    <span className="ic">0{idx + 1}</span>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )
    }
    if (b === 'strategic-partners') {
      const groups: PartnerItem['category'][] = [
        'Hotels & resorts',
        'Attractions',
        'Airlines & cruise lines',
      ]
      const partners = getPartners()
      return (
        <>
          <PlainHero
            eyebrow="About AB Tours UAE"
            title="Strategic Partners"
            lead="Hotels, attractions, airlines and suppliers we work with."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Strategic Partners' },
            ]}
          />
          <section className="pad">
            <div className="wrap">
              {groups.map((g) => (
                <div key={g} className="rv" style={{ marginBottom: '50px' }}>
                  <span className="eyebrow">{g}</span>
                  <div className="logos">
                    {partners
                      .filter((p) => p.category === g)
                      .map((p) => (
                        <span key={p.id}>{p.name}</span>
                      ))}
                  </div>
                </div>
              ))}
              <Link className="btn btn-green" href="/contact/partner-enquiries">
                Become a partner <ArrowIcon />
              </Link>
            </div>
          </section>
        </>
      )
    }
    if (b === 'testimonials') {
      return (
        <>
          <PlainHero
            eyebrow="About AB Tours UAE"
            title="Testimonials"
            lead="What guests and partners say about travelling with us."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Testimonials' },
            ]}
          />
          <section className="pad">
            <div className="wrap">
              <div className="quotes">
                {getTestimonials().map((t) => (
                  <figure
                    key={t.id}
                    className="quote rv"
                    style={{ border: '1px solid var(--line)' }}
                  >
                    <blockquote>“{t.quote}”</blockquote>
                    <figcaption>
                      {t.author}, {t.locationOrCompany}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </>
      )
    }
  }

  if (a === 'resources') {
    if (!b) {
      const page = getOverviewPage('resources')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'travel-guides') {
      if (!c) {
        return (
          <>
            <PlainHero
              eyebrow="Resources"
              title="Travel Guides"
              lead="Practical guides to plan with confidence."
              crumbs={[
                { label: 'Home', href: '/' },
                { label: 'Resources', href: '/resources' },
                { label: 'Travel Guides' },
              ]}
            />
            <section className="pad">
              <div className="wrap">
                <div className="cards">
                  {getGuides().map((guide) => (
                    <Link
                      key={guide.slug}
                      className="card rv"
                      href={`/resources/travel-guides/${guide.slug}`}
                    >
                      <div className="ph wide" style={{ position: 'relative' }}>
                        <Image
                          src={guide.cardImage.url}
                          alt={guide.cardImage.alt}
                          fill
                          sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
                          style={{ objectFit: 'cover' }}
                        />
                        <span className="tag">{guide.tag}</span>
                      </div>
                      <h3>{guide.title}</h3>
                      <span className="link">
                        Read the guide <ArrowIcon />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </>
        )
      }
      const guide = getGuide(c)
      if (!guide) notFound()
      const related = getGuides().filter((g) => g.slug !== c).slice(0, 3)
      return (
        <>
          <PageHero
            image={guide.cardImage}
            eyebrow={guide.tag}
            title={guide.title}
            lead={guide.intro}
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'Resources', href: '/resources' },
              { label: 'Travel Guides', href: '/resources/travel-guides' },
              { label: guide.title },
            ]}
          />
          <section className="pad">
            <div className="wrap" style={{ maxWidth: '820px' }}>
              <div className="rv">
                <Ornament />
                <p
                  style={{
                    fontSize: '19px',
                    color: 'var(--navy)',
                    marginTop: '20px',
                    marginBottom: '24px',
                  }}
                >
                  {guide.intro}
                </p>
                {guide.bodyParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    style={{ color: '#3C4A66', fontSize: '16.5px', marginBottom: '18px' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>
          {related.length > 0 ? (
            <section className="pad-s bg-sand">
              <div className="wrap">
                <div className="head rv">
                  <h2>More travel guides</h2>
                  <Link className="link" href="/resources/travel-guides">
                    All guides <ArrowIcon />
                  </Link>
                </div>
                <div className="cards">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      className="card rv"
                      href={`/resources/travel-guides/${item.slug}`}
                    >
                      <div className="ph wide" style={{ position: 'relative' }}>
                        <Image
                          src={item.cardImage.url}
                          alt={item.cardImage.alt}
                          fill
                          sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
                          style={{ objectFit: 'cover' }}
                        />
                        <span className="tag">{item.tag}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <span className="link">
                        Read the guide <ArrowIcon />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ) : null}
          <EnquiryBand
            title="Planning a trip to the UAE?"
            description="Tell us your dates and interests and our travel designers will prepare a proposal."
            defaultInterest={guide.title}
          />
        </>
      )
    }
    if (b === 'blog') {
      if (!c) {
        return (
          <>
            <PlainHero
              eyebrow="Resources"
              title="Blog"
              lead="Stories and news from the AB Tours UAE team."
              crumbs={[
                { label: 'Home', href: '/' },
                { label: 'Resources', href: '/resources' },
                { label: 'Blog' },
              ]}
            />
            <section className="pad">
              <div className="wrap">
                {getBlogPosts().map((post) => (
                  <Link
                    key={post.slug}
                    className="jrow rv"
                    href={`/resources/blog/${post.slug}`}
                  >
                    <div className="img" style={{ position: 'relative' }}>
                      <Image
                        src={post.cardImage.url}
                        alt={post.cardImage.alt}
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div>
                      <span className="eyebrow">
                        {post.date} · {post.category}
                      </span>
                      <h3>{post.title}</h3>
                      <p style={{ color: '#3C4A66', marginBottom: '20px' }}>{post.summary}</p>
                      <span className="link">
                        Read more <ArrowIcon />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )
      }
      const post = getBlogPost(c)
      if (!post) notFound()
      return (
        <>
          <PageHero
            image={post.cardImage}
            eyebrow={`${post.date} · ${post.category}`}
            title={post.title}
            lead={post.summary}
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'Resources', href: '/resources' },
              { label: 'Blog', href: '/resources/blog' },
              { label: post.title },
            ]}
          />
          <section className="pad">
            <div className="wrap" style={{ maxWidth: '820px' }}>
              <div className="rv">
                <Ornament />
                <p
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '12px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginTop: '18px',
                    marginBottom: '20px',
                  }}
                >
                  {post.date} · {post.category}
                </p>
                {post.bodyParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    style={{ color: '#3C4A66', fontSize: '16.5px', marginBottom: '18px' }}
                  >
                    {paragraph}
                  </p>
                ))}
                <p style={{ marginTop: '32px' }}>
                  <Link className="link" href="/resources/blog">
                    Back to blog <ArrowIcon />
                  </Link>
                </p>
              </div>
            </div>
          </section>
        </>
      )
    }
    if (b === 'faqs' && !c) {
      return (
        <>
          <PlainHero
            eyebrow="Resources"
            title="FAQs"
            lead="Quick answers to common questions."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'Resources', href: '/resources' },
              { label: 'FAQs' },
            ]}
          />
          <section className="pad-s">
            <div className="wrap faq">
              {getFAQGroups().map((group) => (
                <React.Fragment key={group.groupKey}>
                  <h3>{group.groupTitle}</h3>
                  {group.items.map((item) => (
                    <details key={item.question}>
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </section>
        </>
      )
    }
  }

  if (a === 'contact' && !c) {
    const site = getSiteData()
    if (!b) {
      return (
        <>
          <PlainHero
            eyebrow="Contact & Enquiries"
            title="Let’s talk"
            lead="Choose the best way to start. Every request reaches a real person on our UAE team."
            crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
          />
          <section className="pad-s">
            <div className="wrap">
              <div className="cta3">
                <Link
                  className="rv"
                  href="/contact/request-a-quote"
                  style={{ background: 'var(--green)', color: '#fff' }}
                >
                  <h3>Request a Quote</h3>
                  <p>Tell us your plans and get a proposal.</p>
                  <span className="link" style={{ color: '#fff' }}>
                    Start <ArrowIcon />
                  </span>
                </Link>
                <Link
                  className="rv"
                  href="/contact/consultation-request"
                  style={{ background: 'var(--blue)', color: '#fff' }}
                >
                  <h3>Book a Consultation</h3>
                  <p>Speak to a travel designer.</p>
                  <span className="link" style={{ color: '#fff' }}>
                    Book <ArrowIcon />
                  </span>
                </Link>
                <Link
                  className="rv"
                  href="/contact/partner-enquiries"
                  style={{ background: 'var(--tint-blue)', color: 'var(--navy)' }}
                >
                  <h3>Partner Enquiries</h3>
                  <p>Agencies, suppliers and companies.</p>
                  <span className="link">
                    Enquire <ArrowIcon />
                  </span>
                </Link>
              </div>
              <div className="facts rv" style={{ marginTop: '60px' }}>
                <div>
                  <span>Office</span>
                  <b>{site.contactDetails.office}</b>
                </div>
                <div>
                  <span>Phone</span>
                  <b>{site.contactDetails.phone}</b>
                </div>
                <div>
                  <span>WhatsApp</span>
                  <b>{site.contactDetails.whatsapp}</b>
                </div>
                <div>
                  <span>Email</span>
                  <b>{site.contactDetails.email}</b>
                </div>
              </div>
            </div>
          </section>
        </>
      )
    }
    if (b === 'request-a-quote') {
      return <ThreeStepQuoteForm options={site.quotePlannerOptions} />
    }
    if (b === 'consultation-request') {
      return (
        <>
          <PlainHero
            eyebrow="Contact & Enquiries"
            title="Book a Consultation"
            lead="A 20-minute conversation with a travel designer — by phone, WhatsApp or video."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'Contact', href: '/contact' },
              { label: 'Consultation Requests' },
            ]}
          />
          <ConsultationForm
            topics={site.consultationFormOptions.topics}
            channels={site.consultationFormOptions.channels}
            times={site.consultationFormOptions.times}
          />
        </>
      )
    }
    if (b === 'partner-enquiries') {
      return (
        <>
          <PlainHero
            eyebrow="Contact & Enquiries"
            title="Partner Enquiries"
            lead="For travel agencies, tour operators, suppliers and corporate partners."
            crumbs={[
              { label: 'Home', href: '/' },
              { label: 'Contact', href: '/contact' },
              { label: 'Partner Enquiries' },
            ]}
          />
          <PartnerEnquiryForm
            partnerTypes={site.partnerFormOptions.partnerTypes}
            interests={site.partnerFormOptions.interests}
          />
        </>
      )
    }
  }

  if (a === 'privacy-policy' && !b) {
    return (
      <>
        <PlainHero
          eyebrow="Legal"
          title="Privacy Policy"
          lead="How AB Tours UAE collects and handles enquiry details."
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        />
        <section className="pad">
          <div className="wrap" style={{ maxWidth: '820px' }}>
            <div className="rv">
              <p style={{ color: '#3C4A66', fontSize: '16.5px', marginBottom: '18px' }}>
                [Privacy policy content from the CMS — explaining what enquiry data is
                collected, how it is used to prepare travel proposals, and how visitors can
                contact AB Tours UAE regarding their data.]
              </p>
            </div>
          </div>
        </section>
      </>
    )
  }

  if (a === 'terms' && !b) {
    return (
      <>
        <PlainHero
          eyebrow="Legal"
          title="Terms & Conditions"
          lead="Website terms and enquiry conditions for AB Tours UAE."
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
        />
        <section className="pad">
          <div className="wrap" style={{ maxWidth: '820px' }}>
            <div className="rv">
              <p style={{ color: '#3C4A66', fontSize: '16.5px', marginBottom: '18px' }}>
                [Terms and conditions content from the CMS — covering enquiry proposals,
                pricing notes, and destination management services operated by AB Tours UAE,
                part of AB Group.]
              </p>
            </div>
          </div>
        </section>
      </>
    )
  }

  notFound()
}
