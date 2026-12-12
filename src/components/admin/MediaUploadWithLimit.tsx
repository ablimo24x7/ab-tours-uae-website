'use client'

import { toast, Upload, useConfig, useDocumentInfo } from '@payloadcms/ui'
import React from 'react'
import { getMediaSizeError, MEDIA_SIZE_LIMITS } from '@/lib/mediaLimits'

export function MediaUploadWithLimit(props: Partial<React.ComponentProps<typeof Upload>> = {}) {
  const { getEntityConfig } = useConfig()
  const { initialState } = useDocumentInfo()
  const collectionSlug = props.collectionSlug || 'media'
  const collectionConfig = getEntityConfig({ collectionSlug })
  const uploadConfig = props.uploadConfig ?? collectionConfig?.upload

  const handleChangeCapture = (e: React.ChangeEvent<HTMLDivElement>) => {
    const target = e.target
    if (!(target instanceof HTMLInputElement) || target.type !== 'file') return
    const file = target.files?.[0]
    if (!file) return
    const err = getMediaSizeError(file.size, file.type)
    if (err) {
      e.stopPropagation()
      e.preventDefault()
      target.value = ''
      toast.error(err)
    }
  }

  const handleDropCapture = (e: React.DragEvent<HTMLDivElement>) => {
    const file = e.dataTransfer?.files?.[0]
    if (!file) return
    const err = getMediaSizeError(file.size, file.type)
    if (err) {
      e.stopPropagation()
      e.preventDefault()
      toast.error(err)
    }
  }

  if (!uploadConfig) return null

  return (
    <div onChangeCapture={handleChangeCapture} onDropCapture={handleDropCapture}>
      <Upload
        {...props}
        collectionSlug={collectionSlug}
        initialState={props.initialState ?? initialState}
        uploadConfig={uploadConfig}
      />
      <p
        style={{
          marginTop: '6px',
          marginBottom: '12px',
          fontSize: '12.5px',
          color: 'var(--theme-elevation-550)',
        }}
      >
        {MEDIA_SIZE_LIMITS.description}
      </p>
    </div>
  )
}
