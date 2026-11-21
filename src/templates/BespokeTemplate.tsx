import { EnquiryBand } from '@/components/EnquiryBand'
import {
  type GeneralBlockContextData,
  GeneralBlockRenderer,
} from '@/components/GeneralBlockRenderer'
import { PageHero } from '@/components/PageHero'
import { IMG, img } from '@/content/static/media'
import type { HolidayStyleItem } from '@/content/types'

const DEFAULT_STEPS = [
  { title: 'Consultation', text: 'A conversation about what you love.' },
  { title: 'First draft', text: 'A route, hotels and experiences.' },
  { title: 'Refine', text: 'We adjust until it feels right.' },
  { title: 'Travel', text: 'Every detail arranged and supported.' },
]

export function BespokeTemplate({
  style,
  generalData,
}: {
  style?: HolidayStyleItem
  generalData?: GeneralBlockContextData
}) {
  const sc = style?.sectionControls
  const showSteps = !sc?.destinations?.hidden
  const showEnquiry = !sc?.enquiryBand?.hidden
  const steps =
    style?.bespokeSteps && style.bespokeSteps.length > 0
      ? style.bespokeSteps.map((s) => ({ title: s.name, text: s.line }))
      : DEFAULT_STEPS

  return (
    <>
      <PageHero
        image={style?.heroImage || img(IMG.map, 'Bespoke Itineraries', 1800)}
        eyebrow="International Outbound Holidays"
        title={style?.title || 'Bespoke Itineraries'}
        lead={
          style?.lead ||
          'A holiday designed from a blank page — around your dates, interests and budget.'
        }
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'International Holidays', href: '/international-holidays' },
          { label: style?.title || 'Bespoke Itineraries' },
        ]}
        ctas={[
          {
            label: 'Book a consultation',
            href: '/contact/consultation-request',
            variant: 'green',
          },
        ]}
      />
      {showSteps ? (
        <section className="pad">
          <div className="wrap">
            <div className="head rv">
              <h2>
                {sc?.destinations?.heading || 'How a bespoke trip comes together'}
              </h2>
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
            style?.enquiryBandHeading ||
            'Start your bespoke itinerary'
          }
          description={
            sc?.enquiryBand?.intro ||
            'Share a few ideas and a travel designer will be in touch.'
          }
          defaultInterest="Bespoke itinerary"
        />
      ) : null}
      {generalData && style?.extraSections?.length
        ? style.extraSections.map((block, idx) => (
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
