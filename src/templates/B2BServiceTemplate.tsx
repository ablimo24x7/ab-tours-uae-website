import Image from 'next/image'
import { EnquiryBand } from '@/components/EnquiryBand'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { Ornament } from '@/components/Ornament'
import { PageHero } from '@/components/PageHero'
import type { B2BServiceItem } from '@/content/types'

export function B2BServiceTemplate({
  service,
  generalData,
}: {
  service: B2BServiceItem
  generalData?: GeneralBlockContextData
}) {
  const sc = service.sectionControls
  const showWhatWeHandle = !sc?.whatWeHandle?.hidden
  const showHowWeWork = !sc?.howWeWork?.hidden
  const showEnquiry = !sc?.enquiryBand?.hidden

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
      {showWhatWeHandle ? (
        <section className="pad">
          <div className="wrap editorial">
            <div className="rv">
              <Ornament />
              <h2>{sc?.whatWeHandle?.heading || 'What we handle'}</h2>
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
      ) : null}
      {showHowWeWork ? (
        <section className="pad-s bg-sand" style={{ padding: '100px 0' }}>
          <div className="wrap">
            <div className="head rv">
              <h2>{sc?.howWeWork?.heading || 'How we work'}</h2>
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
      ) : null}
      {showEnquiry ? (
        <EnquiryBand
          title={
            sc?.enquiryBand?.heading ||
            service.enquiryBandHeading ||
            `Talk to us about ${service.title}`
          }
          description={
            sc?.enquiryBand?.intro || 'Share your brief; we reply with a proposal.'
          }
          defaultInterest={service.title}
        />
      ) : null}
      {generalData && service.extraSections?.length
        ? service.extraSections.map((block, idx) => (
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
