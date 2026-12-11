export const MEDIA_SIZE_LIMITS = {
  imageMaxBytes: 2 * 1024 * 1024,
  videoMaxBytes: 10 * 1024 * 1024,
  imageMaxMB: 2,
  videoMaxMB: 10,
  description: 'Images up to 2 MB · Videos up to 10 MB',
} as const

export function getMediaSizeError(
  filesize: number | null | undefined,
  mimeType: string | null | undefined,
): string | null {
  if (typeof filesize !== 'number' || filesize <= 0) return null
  const mime = (mimeType || '').toLowerCase()
  if (mime.startsWith('image/') && filesize > MEDIA_SIZE_LIMITS.imageMaxBytes) {
    const mb = (filesize / (1024 * 1024)).toFixed(1)
    return `This image is ${mb} MB. The maximum is ${MEDIA_SIZE_LIMITS.imageMaxMB} MB. Please compress it and try again.`
  }
  if (mime.startsWith('video/') && filesize > MEDIA_SIZE_LIMITS.videoMaxBytes) {
    const mb = (filesize / (1024 * 1024)).toFixed(1)
    return `This video is ${mb} MB. The maximum is ${MEDIA_SIZE_LIMITS.videoMaxMB} MB. Please compress it and try again.`
  }
  return null
}
