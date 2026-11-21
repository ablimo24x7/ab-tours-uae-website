import Image from 'next/image'
import Link from 'next/link'
import { AdventuresRail } from '@/components/AdventuresRail'
import { ArrowIcon } from '@/components/ArrowIcon'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FAQList } from '@/components/FAQList'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { Ornament } from '@/components/Ornament'
import { PackageRows } from '@/components/PackageRows'
import { PageHero } from '@/components/PageHero'
import type {
  AdventureItem,
  DayTripItem,
  EmirateItem,
  PackageItem,
  TicketItem,
} from '@/content/types'

interface EmirateTemplateProps {
  emirate: EmirateItem
  trips: DayTripItem[]
  packages: PackageItem[]
  tickets: TicketItem[]
  adventures: AdventureItem[]
  generalData?: GeneralBlockContextData
}

export function EmirateTemplate({
  emirate,
  trips,
  packages,
  tickets,
  adventures,
  generalData,
}: EmirateTemplateProps) {
  const sc = emirate.sectionControls
  const showStory = !sc?.story?.hidden
  const showAdventures = !sc?.adventures?.hidden && adventures.length >= 2
  const showTrips = !sc?.dayTrips?.hidden && trips.length > 0
  const showPackages = !sc?.packages?.hidden && packages.length > 0
  const showTickets = !sc?.tickets?.hidden && tickets.length > 0
  const showKnow = !sc?.goodToKnow?.hidden
  const showFaqs = !sc?.faqs?.hidden && emirate.faqs.length > 0
  const showEnquiry = !sc?.enquiryBand?.hidden

  const storyHeading =
    sc?.story?.heading || emirate.storyHeading || `${emirate.name}, our way`
  const adventuresHeading = sc?.adventures?.heading || `Thrills in ${emirate.name}`
  const tripsHeading = sc?.dayTrips?.heading || `Day trips in ${emirate.name}`
  const packagesHeading = sc?.packages?.heading || `Packages including ${emirate.name}`
  const ticketsHeading =
    sc?.tickets?.heading || `Attraction tickets in ${emirate.name}`
  const faqsHeading = sc?.faqs?.heading || `${emirate.name} — your questions`
  const enquiryHeading =
    sc?.enquiryBand?.heading ||
    emirate.enquiryBandHeading ||
    `Plan your ${emirate.name} experience`
  const enquiryDesc =
    sc?.enquiryBand?.intro || 'A travel designer replies with ideas and a quote.'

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
          {showStory ? <a href="#story">The story</a> : null}
          {showTrips ? <a href="#trips">Day trips</a> : null}
          {showPackages ? <a href="#packages">Packages</a> : null}
          {showTickets ? <a href="#tickets">Tickets</a> : null}
          {showKnow ? <a href="#know">Good to know</a> : null}
          {showFaqs ? <a href="#faq">FAQs</a> : null}
        </div>
      </nav>
      {showStory ? (
        <section className="pad" id="story">
          <div className="wrap editorial">
            <div className="rv">
              <Ornament />
              <h2>{storyHeading}</h2>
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
      ) : null}
      {showAdventures ? (
        <AdventuresRail
          heading={adventuresHeading}
          intro={sc?.adventures?.intro}
          items={adventures}
        />
      ) : null}
      {showTrips ? (
        <section className="pad-s bg-sand" id="trips" style={{ padding: '100px 0' }}>
          <div className="wrap">
            <div className="head rv">
              <h2>{tripsHeading}</h2>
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
      {showPackages ? (
        <section className="pad" id="packages">
          <div className="wrap">
            <div className="head rv">
              <h2>{packagesHeading}</h2>
            </div>
            <PackageRows packages={packages.slice(0, 2)} />
          </div>
        </section>
      ) : null}
      {showTickets ? (
        <section className="pad-s" id="tickets">
          <div className="wrap">
            <div className="head rv">
              <h2>{ticketsHeading}</h2>
              <Link className="link" href="/uae-experiences/attraction-tickets">
                All tickets <ArrowIcon />
              </Link>
            </div>
            <div className="cards">
              {tickets.slice(0, 3).map((ticket) => (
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
      {showKnow ? (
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
      ) : null}
      {showFaqs ? (
        <div id="faq">
          <FAQList title={faqsHeading} items={emirate.faqs} />
        </div>
      ) : null}
      {showEnquiry ? (
        <EnquiryBand
          title={enquiryHeading}
          description={enquiryDesc}
          defaultInterest={emirate.name}
        />
      ) : null}
      {generalData && emirate.extraSections?.length
        ? emirate.extraSections.map((block, idx) => (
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
