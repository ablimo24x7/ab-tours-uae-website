export function toFilterValue(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9+]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
