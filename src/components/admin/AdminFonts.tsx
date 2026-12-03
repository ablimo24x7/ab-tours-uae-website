import { Instrument_Serif, Inter_Tight } from 'next/font/google'
import React from 'react'

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
})

export function AdminFonts() {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `:root{--sans:${interTight.style.fontFamily};--serif:${instrumentSerif.style.fontFamily};--font-body:${interTight.style.fontFamily};--font-serif:${instrumentSerif.style.fontFamily};}`,
      }}
    />
  )
}
