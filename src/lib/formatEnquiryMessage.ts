export const DEFAULT_SUCCESS_MESSAGE =
  "Thank you, {name}. We've received your request and our team will be in touch shortly."

export const DEFAULT_ERROR_MESSAGE =
  'Unable to submit your request. Please try again.'

export function cleanReplyTime(value?: string | null): string {
  const trimmed = (value || '').trim()
  if (!trimmed || trimmed === '[response time]') return ''
  return trimmed
}

export function formatSuccessMessage(
  template: string | null | undefined,
  name: string,
  replyTimePromise?: string | null,
): string {
  const raw = (template || DEFAULT_SUCCESS_MESSAGE).trim()
  const cleanName = name.trim() || 'there'
  let msg = raw.replace(/\{name\}/g, cleanName)
  const reply = cleanReplyTime(replyTimePromise)
  if (reply) {
    msg = `${msg} Our team will reply within ${reply}.`
  }
  return msg
}
