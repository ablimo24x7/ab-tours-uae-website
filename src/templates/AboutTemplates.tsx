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

export function WhyABToursTemplate() {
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
