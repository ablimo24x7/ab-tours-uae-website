'use client'

import { Instrument_Serif, Inter_Tight } from 'next/font/google'
import React, { useEffect } from 'react'

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--sans',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--serif',
  display: 'swap',
})

export function AdminFontProvider({ children }: { children?: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add(interTight.variable, instrumentSerif.variable)
    return () => {
      root.classList.remove(interTight.variable, instrumentSerif.variable)
    }
  }, [])

  return (
    <div className={`${interTight.variable} ${instrumentSerif.variable} ab-admin-font-root`}>
      {children}
    </div>
  )
}
