import Image from 'next/image'
import { EnquiryBand } from '@/components/EnquiryBand'
import { FAQList } from '@/components/FAQList'
import { PageHero } from '@/components/PageHero'
import { PriceDisplay } from '@/components/PriceDisplay'
import type { TicketItem } from '@/content/types'

interface TicketDetailTemplateProps {
  ticket: TicketItem
}

export function TicketDetailTemplate({ ticket }: TicketDetailTemplateProps) {
  const included = ticket.whatsIncluded || []
  const ticketTypes = ticket.ticketTypes || []
  const faqs = ticket.faqs || []

  return (
    <>
      <PageHero
        image={ticket.cardImage}
        eyebrow={ticket.emirate || 'Attraction Tickets'}
        title={ticket.title}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'UAE Experiences', href: '/uae-experiences' },
          { label: 'Attraction Tickets', href: '/uae-experiences/attraction-tickets' },
          { label: ticket.title },
        ]}
      />
      <section className="pad">
        <div className="wrap">
          <div className="facts rv">
            {ticket.emirate ? (
              <div>
                <span>Emirate</span>
                <b>{ticket.emirate}</b>
              </div>
            ) : null}
            <div>
              <span>Price</span>
              <b>
                <PriceDisplay
                  price={ticket.price || { priceType: 'on_request' }}
                />
              </b>
            </div>
          </div>
          {included.length > 0 || ticketTypes.length > 0 ? (
            <div className="inc rv" style={{ marginTop: '48px' }}>
              {included.length > 0 ? (
                <div style={{ background: 'var(--tint-green)' }}>
                  <b>What’s included</b>
                  <ul>
                    {included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {ticketTypes.length > 0 ? (
                <div style={{ background: 'var(--sand)' }}>
                  <b>Ticket types</b>
                  <ul>
                    {ticketTypes.map((tt) => (
                      <li key={tt.name}>
                        <strong>{tt.name}</strong>
                        {tt.description ? ` — ${tt.description}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
          <p className="rv" style={{ color: 'var(--muted)', marginTop: '32px' }}>
            Ticket requests are confirmed by our team with dates, times and the best
            combination for your group.
          </p>
          {ticket.cardImage.url ? (
            <div className="grid-2 rv" style={{ marginTop: '40px' }}>
              <div className="ph wide" style={{ position: 'relative' }}>
                <Image
                  src={ticket.cardImage.url}
                  alt={ticket.cardImage.alt}
                  fill
                  sizes="(max-width: 980px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>
      {faqs.length > 0 ? (
        <FAQList title="Ticket FAQs" items={faqs} />
      ) : null}
      <EnquiryBand
        title={`Ask about ${ticket.title}`}
        description="Tell us your preferred date and group size; our team will confirm ticket options."
        defaultInterest={`Tickets: ${ticket.title}`}
      />
    </>
  )
}
