import Image from 'next/image'
import Link from 'next/link'
import { AdventuresRail } from '@/components/AdventuresRail'
import { ArrowIcon } from '@/components/ArrowIcon'
import { FilterableListing } from '@/components/FilterableListing'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import { PriceTagIcon } from '@/components/PriceTagIcon'
import { IMG, img } from '@/content/static/media'
import { buildTicketFilters } from '@/lib/listingFilters'
import type { AdventureItem, TicketItem } from '@/content/types'

interface TicketsTemplateProps {
  tickets: TicketItem[]
  adventures: AdventureItem[]
}

export function TicketsTemplate({ tickets, adventures }: TicketsTemplateProps) {
  const ticketFilters = buildTicketFilters(tickets)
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
          <FilterableListing
            layout="cards"
            groups={ticketFilters.groups}
            items={ticketFilters.meta}
          >
            {tickets.map((ticket) => {
              const href = `/uae-experiences/attraction-tickets/${ticket.slug}`
              return (
                <div key={ticket.slug} className="card rv">
                  <Link href={href} style={{ display: 'contents' }}>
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
                  </Link>
                  <span className="meta">{ticket.emirate}</span>
                  <h3>
                    <Link href={href} style={{ textDecoration: 'none' }}>
                      {ticket.title}
                    </Link>
                  </h3>
                  <p className="c7price">
                    <PriceTagIcon />
                    <PriceDisplay
                      price={ticket.price || { priceType: 'on_request' }}
                    />
                  </p>
                  <div className="actions">
                    <Link className="link" href={href}>
                      See details <ArrowIcon />
                    </Link>
                    <button
                      type="button"
                      className="link"
                      data-quote={`Tickets: ${ticket.title}`}
                    >
                      Request a quote <ArrowIcon />
                    </button>
                  </div>
                </div>
              )
            })}
          </FilterableListing>
          <p className="rv" style={{ color: 'var(--muted)', marginTop: '40px' }}>
            Ticket requests are confirmed by our team with dates, times and the best
            combination for your group.
          </p>
        </div>
      </section>
      <AdventuresRail heading="Go big. The UAE does." items={adventures} light />
    </>
  )
}
