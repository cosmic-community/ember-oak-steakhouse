import { getMetafieldValue } from '@/lib/cosmic'

/** Returns the first non-empty value found under any of the given keys. */
export function readField(source: object | null | undefined, ...keys: string[]): unknown {
  if (!source) return undefined
  const entries = new Map<string, unknown>(Object.entries(source))
  for (const key of keys) {
    const value = entries.get(key)
    if (value !== undefined && value !== null && value !== '') return value
  }
  return undefined
}

export function readText(source: object | null | undefined, ...keys: string[]): string {
  return getMetafieldValue(readField(source, ...keys)).trim()
}

/** Builds an optimized imgix URL from a Cosmic file value. */
export function imageUrl(image: unknown, width: number, height: number): string {
  if (!image || typeof image !== 'object') return ''
  const imgix = readField(image, 'imgix_url')
  if (typeof imgix === 'string') {
    return `${imgix}?w=${width}&h=${height}&fit=crop&auto=format,compress`
  }
  const url = readField(image, 'url')
  return typeof url === 'string' ? url : ''
}

export function formatPrice(value: unknown): string {
  const raw = getMetafieldValue(value).trim()
  if (!raw) return ''
  const amount = Number(raw)
  if (Number.isNaN(amount)) return raw
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)
}

/** Accepts an array, a comma-separated string, or null. */
export function toTags(value: unknown): string[] {
  if (!value) return []
  const list: unknown[] = Array.isArray(value) ? value : getMetafieldValue(value).split(',')
  return list.map((tag) => getMetafieldValue(tag).trim()).filter(Boolean)
}

/** Turns opening hours (text, HTML, array or object) into display lines. */
export function toLines(value: unknown): string[] {
  if (!value) return []

  if (typeof value === 'string') {
    return value
      .replace(/<br\s*\/?>|<\/(p|li|div|tr|h[1-6])>/gi, '\n')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&nbsp;/g, ' ')
      .replace(/&ndash;/g, '–')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
  }

  if (Array.isArray(value)) {
    return value
      .map((entry: unknown) =>
        entry && typeof entry === 'object'
          ? Object.values(entry).map((part) => getMetafieldValue(part)).filter(Boolean).join(' ')
          : getMetafieldValue(entry)
      )
      .filter(Boolean)
  }

  if (typeof value === 'object') {
    return Object.entries(value).map(([day, hours]) => {
      const label = day.replace(/_/g, ' ')
      return `${label.charAt(0).toUpperCase()}${label.slice(1)}: ${getMetafieldValue(hours)}`
    })
  }

  return [String(value)]
}