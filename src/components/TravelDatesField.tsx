'use client'

import React from 'react'

function getTodayLocal(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export interface TravelDatesFieldProps {
  from: string
  to: string
  onFromChange: (value: string) => void
  onToChange: (value: string) => void
}

export function TravelDatesField({
  from,
  to,
  onFromChange,
  onToChange,
}: TravelDatesFieldProps) {
  const today = getTodayLocal()
  const toMin = from || today

  const handleFromChange = (nextFrom: string) => {
    onFromChange(nextFrom)
    if (nextFrom && to && nextFrom > to) {
      onToChange('')
    }
  }

  return (
    <fieldset className="travel-dates-group">
      <legend className="travel-dates-legend">Travel dates</legend>
      <div className="travel-dates-grid">
        <label className="field">
          From
          <input
            type="date"
            min={today}
            value={from}
            onChange={(e) => handleFromChange(e.target.value)}
          />
        </label>
        <label className="field">
          To
          <input
            type="date"
            min={toMin}
            value={to}
            onChange={(e) => onToChange(e.target.value)}
          />
        </label>
      </div>
    </fieldset>
  )
}
