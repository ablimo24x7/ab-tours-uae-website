'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function LivePreviewListener() {
  const router = useRouter()

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.data &&
        typeof event.data === 'object' &&
        (event.data as { type?: string }).type === 'payload-live-preview'
      ) {
        router.refresh()
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [router])

  return null
}
