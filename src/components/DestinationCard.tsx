import Image from 'next/image'
import Link from 'next/link'
import { ArrowIcon } from '@/components/ArrowIcon'
import { PriceDisplay } from '@/components/PriceDisplay'
import type { DestinationItem, HolidayStyleItem } from '@/content/types'

export function DestinationCard({
  style,
  dest,
}: {
  style: HolidayStyleItem
  dest: DestinationItem
}) {
  const href = `/international-holidays/${style.slug}/${dest.slug}`
  return (
    <div className="card rv">
      <Link href={href} style={{ display: 'contents' }}>
        <div className="ph wide" style={{ position: 'relative' }}>
          <Image
            src={dest.cardImage.url}
            alt={dest.cardImage.alt}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
          <span className="tag">{style.title}</span>
        </div>
      </Link>
      <span className="meta">
        {dest.hasPrice && dest.price ? (
          <PriceDisplay price={dest.price} />
        ) : (
          style.cardNote || dest.cardNote
        )}
      </span>
      <h3>
        <Link href={href} style={{ textDecoration: 'none' }}>
          {dest.name}
        </Link>
      </h3>
      <p>{dest.shortDescription}</p>
      <div className="actions">
        <button
          type="button"
          className="link"
          data-quote={`${style.title}: ${dest.name}`}
        >
          Request a quote <ArrowIcon />
        </button>
      </div>
    </div>
  )
}
