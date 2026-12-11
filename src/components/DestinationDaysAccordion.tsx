'use client'

import Image from 'next/image'
import React, { useId, useState } from 'react'
import type { DestinationDayItem } from '@/content/types'

export function DestinationDaysAccordion({
  days,
}: {
  days: DestinationDayItem[]
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  if (!days || days.length === 0) return null

  return (
    <section className="pad-s">
      <div className="wrap">
        <div className="head rv">
          <h2>Day-by-day itinerary</h2>
        </div>
        <div className="faq rv">
          {days.map((day, idx) => {
            const isOpen = openIndex === idx
            const btnId = `${baseId}-day-btn-${idx}`
            const panelId = `${baseId}-day-panel-${idx}`
            return (
              <div key={`${day.title}-${idx}`} className="faq-item">
                <button
                  type="button"
                  id={btnId}
                  className="faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((cur) => (cur === idx ? null : idx))}
                >
                  <span>{day.title}</span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p>{day.details}</p>
                  {day.image?.url ? (
                    <div className="ph wide" style={{ position: 'relative' }}>
                      <Image
                        src={day.image.url}
                        alt={day.image.alt || day.title}
                        fill
                        sizes="(max-width: 980px) 100vw, 680px"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
