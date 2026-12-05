import Link from 'next/link'
import { ArrowIcon } from '@/components/ArrowIcon'
import { ConsultationForm, PartnerEnquiryForm } from '@/components/ContactForms'
import { PlainHero } from '@/components/PlainHero'
import type { SiteData } from '@/content/types'

export function ContactHubTemplate({ site }: { site: SiteData }) {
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
            <div>
              <span>Office hours</span>
              <b>[Office hours]</b>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function ConsultationRequestTemplate({ site }: { site: SiteData }) {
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

export function PartnerEnquiriesTemplate({ site }: { site: SiteData }) {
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

export function PrivacyPolicyTemplate() {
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

export function TermsTemplate() {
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
