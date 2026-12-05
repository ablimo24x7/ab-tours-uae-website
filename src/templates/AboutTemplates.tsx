import Image from 'next/image'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ArrowIcon'
import { Ornament } from '@/components/Ornament'
import { PageHero } from '@/components/PageHero'
import { PlainHero } from '@/components/PlainHero'
import { IMG, img } from '@/content/static/media'
import type { PartnerItem, TestimonialItem } from '@/content/types'

export function CompanyProfileTemplate() {
  return (
    <>
      <PageHero
        image={img(IMG.coffee, 'Company Profile', 1800)}
        eyebrow="About AB Tours UAE"
        title="Company Profile"
        lead="The licensed destination management company of AB Group, based in Dubai and operating across all seven emirates."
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
            <p>
              Operating under ABT Travel and Tourism LLC, AB.TOURS UAE is a fully licensed destination management company and tour operator led by seasoned travel-trade specialists. We manage bespoke UAE inbound itineraries, curated outbound holiday packages, contracted hotel programs, MICE events, corporate travel, and visa services for global trade partners and travelers.
            </p>
            <p>
              As the dedicated tourism division of AB Group, we work alongside our sister mobility company, AB Transport, and regional group offices in Saudi Arabia and Qatar. This integrated structure pairs local destination expertise with owned fleet logistics and global supplier partnerships for reliable, end-to-end travel management.
            </p>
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
              <b>2026</b>
            </div>
            <div>
              <span>Licence</span>
              <b>1069637</b>
            </div>
            <div>
              <span>Location</span>
              <b>Dubai, UAE</b>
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
              <p>
                AB Group is a leading regional mobility enterprise operating across the UAE, Saudi Arabia, and Qatar. Combining owned passenger fleets—from bespoke VIP chauffeurs to 50-seater event coaches—with licensed tour and travel operations, the group delivers integrated ground logistics, executive mobility, and travel management across the Gulf and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function WhyABToursTemplate() {
  const reasons = [
    { title: 'UAE-Based Local Specialists', text: 'Dubai-based travel experts.' },
    { title: 'Fully Licensed UAE DMC', text: 'DET-accredited tour operations.' },
    { title: 'Owned Fleet Synergy', text: 'Mobility via AB Transport.' },
    { title: 'Single Point of Contact', text: 'One specialist, start to finish' },
    { title: 'Bespoke, Never Off-the-Shelf', text: 'Tailored to your goals.' },
    { title: 'Full-Spectrum B2B Capabilities', text: 'DMC, MICE, corporate, visas.' },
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

export function StrategicPartnersTemplate({ partners }: { partners: PartnerItem[] }) {
  const groups: PartnerItem['category'][] = [
    'Hotels & resorts',
    'Attractions',
    'Airlines & cruise lines',
  ]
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

export function TestimonialsTemplate({
  testimonials,
}: {
  testimonials: TestimonialItem[]
}) {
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
            {testimonials.map((t) => (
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
