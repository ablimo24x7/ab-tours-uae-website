'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { useSiteShell } from '@/components/SiteShellContext'
import type { PriceInfo } from '@/content/types'
import { submitEnquiry } from '@/lib/submitEnquiry'
import { PriceDisplay } from './PriceDisplay'

export interface QuoteAsideProps {
  interestedIn: string
  price: PriceInfo
  priceNote?: string
  showTravellers?: boolean
}

export function QuoteAside({
  interestedIn,
  price,
  priceNote,
  showTravellers = false,
}: QuoteAsideProps) {
  const { toast } = useSiteShell()
  const [loadedAt] = useState<number>(() => Date.now())
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [dates, setDates] = useState('')
  const [interest, setInterest] = useState(interestedIn)
  const [travellers, setTravellers] = useState('2 adults')
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    const res = await submitEnquiry({
      type: 'enquiry_band',
      name,
      contact,
      travelDates: dates,
      interestedIn: showTravellers ? interestedIn : interest,
      travellers: showTravellers ? travellers : undefined,
      website,
      loadedAt,
    })
    setSubmitting(false)
    if (!res.ok) {
      toast(res.error || 'Unable to submit enquiry.')
      return
    }
    toast(
      res.successMessage ||
        `Thank you, ${name.trim() || 'there'}. We've received your request and our team will be in touch shortly.`,
    )
    setName('')
    setContact('')
    setDates('')
  }

  return (
    <aside className="aside rv" aria-label="Request a quote">
      <h3>Request a quote</h3>
      <p className="note">
        <b style={{ color: 'var(--navy)' }}>
          <PriceDisplay price={price} />
        </b>
        {priceNote ? (
          <>
            <br />
            {priceNote}
          </>
        ) : null}
      </p>
      <form onSubmit={handleSubmit}>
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
          Name
          <input required value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="field">
          Email or WhatsApp
          <input required value={contact} onChange={(e) => setContact(e.target.value)} />
        </label>
        <label className="field">
          Travel dates
          <input value={dates} onChange={(e) => setDates(e.target.value)} />
        </label>
        {showTravellers ? (
          <label className="field">
            Travellers
            <input value={travellers} onChange={(e) => setTravellers(e.target.value)} />
          </label>
        ) : (
          <label className="field">
            Interested in
            <input value={interest} onChange={(e) => setInterest(e.target.value)} />
          </label>
        )}
        <button
          className="btn btn-green"
          type="submit"
          disabled={submitting}
          style={{ justifyContent: 'center' }}
        >
          {submitting ? 'Sending…' : 'Send my request'}
        </button>
      </form>
      <p className="note" style={{ marginTop: '16px' }}>
        Prefer to talk?{' '}
        <Link className="link" href="/contact/consultation-request">
          Book a consultation
        </Link>
      </p>
    </aside>
  )
}
