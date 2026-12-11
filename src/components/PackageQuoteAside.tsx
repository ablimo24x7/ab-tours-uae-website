'use client'

import React from 'react'
import type { PriceInfo } from '@/content/types'
import { QuoteAside } from './QuoteAside'

export function PackageQuoteAside({
  packageTitle,
  price,
}: {
  packageTitle: string
  price: PriceInfo
}) {
  return (
    <QuoteAside
      interestedIn={packageTitle}
      price={price}
      priceNote="We’ll tailor it and send a proposal."
      showTravellers
    />
  )
}
