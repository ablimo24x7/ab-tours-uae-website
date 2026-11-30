import React from 'react'

export interface PartnersStripItem {
  id: string
  label: string
  logoUrl?: string
  logoAlt?: string
  website?: string
}

export interface PartnersStripBlockProps {
  label: string
  heading?: string
  items: PartnersStripItem[]
}

function PartnerLogoTile({
  item,
  duplicate = false,
}: {
  item: PartnersStripItem
  duplicate?: boolean
}) {
  const inner = item.logoUrl ? (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={item.logoUrl}
      alt={duplicate ? '' : item.logoAlt || item.label}
      loading="lazy"
    />
  ) : (
    item.label
  )

  if (item.website) {
    return (
      <a
        href={item.website}
        target="_blank"
        rel="noopener noreferrer"
        className="logo-tile"
        tabIndex={duplicate ? -1 : undefined}
        aria-label={duplicate ? undefined : item.label}
      >
        {inner}
      </a>
    )
  }

  return <span className="logo-tile">{inner}</span>
}

export function PartnersStripBlock({
  label,
  heading,
  items,
}: PartnersStripBlockProps) {
  if (items.length === 0) return null

  return (
    <section className="pad-s partners-strip">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">{label}</span>
          {heading ? <h2 style={{ marginTop: '8px' }}>{heading}</h2> : null}
          <div className="logos-marquee">
            <div className="logos-track">
              {items.map((item) => (
                <PartnerLogoTile key={`a-${item.id}`} item={item} />
              ))}
              {items.map((item) => (
                <div
                  key={`b-${item.id}`}
                  className="logos-dup"
                  aria-hidden="true"
                >
                  <PartnerLogoTile item={item} duplicate />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
