export function isPlaceholderText(s: string | null | undefined): boolean {
  const t = (s || '').trim()
  if (!t) return true
  if (t.startsWith('[') && t.endsWith(']')) return true
  if (t.toLowerCase().includes('from the cms')) return true
  return false
}
