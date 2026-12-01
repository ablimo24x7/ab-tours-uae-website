'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import { ArrowIcon } from '@/components/ArrowIcon'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Ornament } from '@/components/Ornament'
import { useSiteShell } from '@/components/SiteShellContext'
import type { MediaAsset } from '@/components/types'
import { submitEnquiry } from '@/lib/submitEnquiry'

export function ThreeStepQuoteForm({
  options,
}: {
  options: Array<{ label: string; image: MediaAsset }>
}) {
  const { toast } = useSiteShell()
  const [loadedAt] = useState<number>(() => Date.now())
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [startDate, setStartDate] = useState('')
  const [nights, setNights] = useState('5')
  const [adults, setAdults] = useState('2')
  const [children, setChildren] = useState('0')
  const [whereTo, setWhereTo] = useState('')
  const [budget, setBudget] = useState('Budget')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredContact, setPreferredContact] = useState('WhatsApp')
  const [notes, setNotes] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const goStep = (n: number) => {
    setStep(n)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleOption = (label: string) => {
    setSelected((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    if (!fullName.trim() || !email.trim() || !email.includes('@') || !phone.trim()) {
      setFormError('Please enter your full name, valid email address, and phone number.')
      return
    }
    setFormError('')
    setSuccessMsg('')
    setSubmitting(true)
    const res = await submitEnquiry({
      type: 'request_a_quote',
      selectedOptions: selected,
      startDate,
      nights: Number(nights) || 5,
      adults: Number(adults) || 2,
      children: Number(children) || 0,
      whereTo,
      budget,
      name: fullName,
      email,
      phone,
      preferredContact,
      message: notes,
      website,
      loadedAt,
    })
    setSubmitting(false)
    if (!res.ok) {
      const msg = res.error || 'Unable to submit enquiry.'
      setFormError(msg)
      toast(msg)
      return
    }
    const okMsg = res.replyTimePromise
      ? `Thank you — our team will reply within ${res.replyTimePromise}.`
      : 'Thank you — our team has received your enquiry.'
    setSuccessMsg(okMsg)
    toast(okMsg)
    setSelected([])
    setStartDate('')
    setWhereTo('')
    setFullName('')
    setEmail('')
    setPhone('')
    setNotes('')
    goStep(0)
  }

  return (
    <section className="pad" style={{ paddingTop: '190px' }}>
      <div className="wrap planner">
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--muted)' }}>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Contact', href: '/contact' },
                { label: 'Request a Quote' },
              ]}
            />
          </div>
          <div style={{ marginTop: '20px' }}>
            <Ornament center />
          </div>
          <h1
            className="serif"
            style={{ fontSize: 'clamp(40px, 5vw, 64px)', marginTop: '16px' }}
          >
            Request a Quote
          </h1>
          <p style={{ color: 'var(--muted)', marginTop: '10px' }}>
            Three short steps. A travel designer replies with a tailored proposal.
          </p>
        </div>

        <div className="pbar" aria-hidden="true">
          <span className={step >= 0 ? 'on' : undefined} />
          <span className={step >= 1 ? 'on' : undefined} />
          <span className={step >= 2 ? 'on' : undefined} />
        </div>

        <form noValidate onSubmit={handleSubmit}>
          {successMsg ? (
            <p
              role="status"
              aria-live="polite"
              style={{
                background: 'var(--tint-green)',
                color: 'var(--green-dark)',
                padding: '14px 18px',
                borderRadius: '12px',
                marginBottom: '18px',
              }}
            >
              {successMsg}
            </p>
          ) : null}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              opacity: 0,
            }}
          />
          <div className={`pstep${step === 0 ? ' on' : ''}`}>
            <h2>What are you planning?</h2>
            <div className="pick">
              {options.map((opt) => (
                <label key={opt.label}>
                  <input
                    type="checkbox"
                    checked={selected.includes(opt.label)}
                    onChange={() => toggleOption(opt.label)}
                  />
                  <span className="opt">
                    <Image
                      src={opt.image.url}
                      alt={opt.image.alt}
                      width={500}
                      height={312}
                      style={{ objectFit: 'cover' }}
                    />
                    <b>{opt.label}</b>
                  </span>
                </label>
              ))}
            </div>
            {formError ? (
              <p role="alert" aria-live="polite" style={{ color: '#991b1b', fontSize: '14px', marginTop: '14px' }}>
                {formError}
              </p>
            ) : null}
            <div className="pnav">
              <span />
              <button type="button" className="btn btn-green" onClick={() => goStep(1)}>
                Next <ArrowIcon />
              </button>
            </div>
          </div>

          <div className={`pstep${step === 1 ? ' on' : ''}`}>
            <h2>When and where?</h2>
            <div className="grid2">
              <label className="field">
                Start date
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </label>
              <label className="field">
                Nights
                <input
                  type="number"
                  min={1}
                  value={nights}
                  onChange={(e) => setNights(e.target.value)}
                />
              </label>
              <label className="field">
                Adults
                <input
                  type="number"
                  min={1}
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                />
              </label>
              <label className="field">
                Children
                <input
                  type="number"
                  min={0}
                  value={children}
                  onChange={(e) => setChildren(e.target.value)}
                />
              </label>
              <label className="field">
                Where to?
                <input
                  placeholder="Emirates or countries"
                  value={whereTo}
                  onChange={(e) => setWhereTo(e.target.value)}
                />
              </label>
              <label className="field">
                Budget level
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  <option>Budget</option>
                  <option>Midrange</option>
                  <option>Premium</option>
                </select>
              </label>
            </div>
            {formError ? (
              <p role="alert" aria-live="polite" style={{ color: '#991b1b', fontSize: '14px', marginTop: '14px' }}>
                {formError}
              </p>
            ) : null}
            <div className="pnav">
              <button type="button" className="btn btn-line" onClick={() => goStep(0)}>
                Back
              </button>
              <button type="button" className="btn btn-green" onClick={() => goStep(2)}>
                Next <ArrowIcon />
              </button>
            </div>
          </div>

          <div className={`pstep${step === 2 ? ' on' : ''}`}>
            <h2>Where should we reply?</h2>
            <div className="grid2">
              <label className="field">
                Full name
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </label>
              <label className="field">
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="field">
                Phone / WhatsApp
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>
              <label className="field">
                Preferred contact
                <select
                  value={preferredContact}
                  onChange={(e) => setPreferredContact(e.target.value)}
                >
                  <option>WhatsApp</option>
                  <option>Email</option>
                  <option>Phone call</option>
                </select>
              </label>
              <label className="field full">
                Anything else?
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>
            </div>
            {formError ? (
              <p role="alert" aria-live="polite" style={{ color: '#991b1b', fontSize: '14px', marginTop: '14px' }}>
                {formError}
              </p>
            ) : null}
            <div className="pnav">
              <button type="button" className="btn btn-line" onClick={() => goStep(1)}>
                Back
              </button>
              <button type="submit" className="btn btn-green">
                Send my request <ArrowIcon />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export function ConsultationForm({
  topics,
  channels,
  times,
}: {
  topics: string[]
  channels: string[]
  times: string[]
}) {
  const { toast } = useSiteShell()
  const [loadedAt] = useState<number>(() => Date.now())
  const [topic, setTopic] = useState(topics[0] || '')
  const [channel, setChannel] = useState(channels[0] || '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState(times[0] || '')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    if (!fullName.trim() || !phone.trim()) {
      setFormError('Please enter your full name and phone / WhatsApp number.')
      return
    }
    setFormError('')
    setSuccessMsg('')
    setSubmitting(true)
    const res = await submitEnquiry({
      type: 'consultation',
      consultationTopic: topic,
      consultationMethod: channel,
      preferredDate: date,
      timeSlot: time,
      name: fullName,
      phone,
      message: notes,
      website,
      loadedAt,
    })
    setSubmitting(false)
    if (!res.ok) {
      const msg = res.error || 'Unable to submit enquiry.'
      setFormError(msg)
      toast(msg)
      return
    }
    const okMsg = res.replyTimePromise
      ? `Thank you — our team will reply within ${res.replyTimePromise}.`
      : 'Thank you — our team has received your consultation request.'
    setSuccessMsg(okMsg)
    toast(okMsg)
    setDate('')
    setFullName('')
    setPhone('')
    setNotes('')
  }

  return (
    <section className="pad-s">
      <div className="wrap" style={{ maxWidth: '880px' }}>
        <form noValidate className="grid2" onSubmit={handleSubmit}>
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              opacity: 0,
            }}
          />
          <label className="field">
            Topic
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="field">
            How should we talk?
            <select value={channel} onChange={(e) => setChannel(e.target.value)}>
              {channels.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Preferred date
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field">
            Preferred time (UAE)
            <select value={time} onChange={(e) => setTime(e.target.value)}>
              {times.map((tm) => (
                <option key={tm}>{tm}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Full name
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </label>
          <label className="field">
            Phone / WhatsApp
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
          <label className="field full">
            What would you like to discuss?
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <div className="full">
            {formError ? (
              <p role="alert" aria-live="polite" style={{ color: '#991b1b', fontSize: '14px', marginBottom: '12px' }}>
                {formError}
              </p>
            ) : null}
            {successMsg ? (
              <p
                role="status"
                aria-live="polite"
                style={{
                  background: 'var(--tint-green)',
                  color: 'var(--green-dark)',
                  padding: '14px 18px',
                  borderRadius: '12px',
                  marginBottom: '12px',
                }}
              >
                {successMsg}
              </p>
            ) : null}
            <button className="btn btn-green" type="submit">
              Request my consultation <ArrowIcon />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export function PartnerEnquiryForm({
  partnerTypes,
  interests,
}: {
  partnerTypes: string[]
  interests: string[]
}) {
  const { toast } = useSiteShell()
  const [loadedAt] = useState<number>(() => Date.now())
  const [partnerType, setPartnerType] = useState(partnerTypes[0] || '')
  const [company, setCompany] = useState('')
  const [country, setCountry] = useState('')
  const [licence, setLicence] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [interest, setInterest] = useState(interests[0] || '')
  const [notes, setNotes] = useState('')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    if (!company.trim() || !country.trim() || !contactName.trim() || !email.trim() || !email.includes('@')) {
      setFormError('Please enter your company, country, contact name, and valid email address.')
      return
    }
    setFormError('')
    setSuccessMsg('')
    setSubmitting(true)
    const res = await submitEnquiry({
      type: 'partner',
      partnerType,
      company,
      country,
      licenceNumber: licence,
      name: contactName,
      email,
      interestedIn: interest,
      message: notes,
      website,
      loadedAt,
    })
    setSubmitting(false)
    if (!res.ok) {
      const msg = res.error || 'Unable to submit enquiry.'
      setFormError(msg)
      toast(msg)
      return
    }
    const okMsg = res.replyTimePromise
      ? `Thank you — our team will reply within ${res.replyTimePromise}.`
      : 'Thank you — our team has received your partner enquiry.'
    setSuccessMsg(okMsg)
    toast(okMsg)
    setCompany('')
    setCountry('')
    setLicence('')
    setContactName('')
    setEmail('')
    setNotes('')
  }

  return (
    <section className="pad-s">
      <div className="wrap" style={{ maxWidth: '880px' }}>
        <form noValidate className="grid2" onSubmit={handleSubmit}>
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-9999px',
              width: '1px',
              height: '1px',
              opacity: 0,
            }}
          />
          <label className="field">
            I am a…
            <select value={partnerType} onChange={(e) => setPartnerType(e.target.value)}>
              {partnerTypes.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Company name
            <input
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </label>
          <label className="field">
            Country
            <input required value={country} onChange={(e) => setCountry(e.target.value)} />
          </label>
          <label className="field">
            Licence / registration no.
            <input value={licence} onChange={(e) => setLicence(e.target.value)} />
          </label>
          <label className="field">
            Contact name
            <input
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
            />
          </label>
          <label className="field">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="field full">
            Interested in
            <select value={interest} onChange={(e) => setInterest(e.target.value)}>
              {interests.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          <label className="field full">
            Tell us about your business
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <div className="full">
            {formError ? (
              <p role="alert" aria-live="polite" style={{ color: '#991b1b', fontSize: '14px', marginBottom: '12px' }}>
                {formError}
              </p>
            ) : null}
            {successMsg ? (
              <p
                role="status"
                aria-live="polite"
                style={{
                  background: 'var(--tint-green)',
                  color: 'var(--green-dark)',
                  padding: '14px 18px',
                  borderRadius: '12px',
                  marginBottom: '12px',
                }}
              >
                {successMsg}
              </p>
            ) : null}
            <button className="btn btn-green" type="submit">
              Send partner enquiry <ArrowIcon />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
