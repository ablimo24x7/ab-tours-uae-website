import React from 'react'
import type { PriceInfo } from '@/content/types'

export function PriceDisplay({ price }: { price: PriceInfo }) {
  if (price.priceType === 'from_aed' && typeof price.amountAED === 'number') {
    return (
      <>
        <span className="price-from">From</span>{' '}
        <span className="price-amount">AED {price.amountAED.toLocaleString()}</span>{' '}
        <span className="price-unit">{price.unit || 'per person'}</span>
      </>
    )
  }

  const trimmedUnit = (price.unit || '').trim()
  if (
    price.priceType === 'on_request' &&
    trimmedUnit &&
    !/^per\s/i.test(trimmedUnit)
  ) {
    return <span className="price-unit">{trimmedUnit}</span>
  }

  return <span className="price-amount">Price on request</span>
}
