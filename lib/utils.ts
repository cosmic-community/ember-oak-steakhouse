import { getMetafieldValue } from '@/lib/cosmic'
import type { CosmicImage, MenuCategory, MenuGroup, MenuItem } from '@/types'

export function imageUrl(image: CosmicImage | null | undefined, width: number, height?: number): string | undefined {
  if (!image?.imgix_url) return undefined
  const size = height ? `w=${width}&h=${height}` : `w=${width}`
  return `${image.imgix_url}?${size}&fit=crop&auto=format,compress`
}

function orderOf(value: unknown): number {
  const order = Number(getMetafieldValue(value) || NaN)
  return Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER
}

function categoryId(item: MenuItem): string {
  const category = item.metadata?.category
  if (!category) return ''
  return typeof category === 'string' ? category : category.id
}

export function groupMenu(categories: MenuCategory[], items: MenuItem[]): MenuGroup[] {
  const sortedItems = [...items].sort(
    (a, b) => orderOf(a.metadata?.display_order) - orderOf(b.metadata?.display_order)
  )
  const groups: MenuGroup[] = [...categories]
    .sort((a, b) => orderOf(a.metadata?.display_order) - orderOf(b.metadata?.display_order))
    .map((category) => ({
      category,
      items: sortedItems.filter((item) => categoryId(item) === category.id),
    }))

  const known = new Set(categories.map((category) => category.id))
  const others = sortedItems.filter((item) => !known.has(categoryId(item)))
  if (others.length > 0) {
    groups.push({ category: { id: 'more', slug: 'more', title: 'More from the Kitchen' }, items: others })
  }

  return groups.filter((group) => group.items.length > 0)
}

export function isFeatured(item: MenuItem): boolean {
  return getMetafieldValue(item.metadata?.featured) === 'true'
}

export function getTags(tags: unknown): string[] {
  if (!Array.isArray(tags)) return []
  return tags.map((tag) => getMetafieldValue(tag)).filter(Boolean)
}

export function formatPrice(price: unknown): string {
  const raw = getMetafieldValue(price)
  const amount = Number(raw)
  if (!raw || !Number.isFinite(amount)) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount)
}

export function safeUrl(value: unknown): string | undefined {
  const url = getMetafieldValue(value).trim()
  return /^https?:\/\//i.test(url) ? url : undefined
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}