import { cache } from 'react'
import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import type { MenuCategory, MenuItem, RestaurantInfo } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
})

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) return String((field as { value: unknown }).value)
  if (typeof field === 'object' && 'key' in field) return String((field as { key: unknown }).key)
  return ''
}

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

async function findObjects<T>(type: string): Promise<T[]> {
  const { cosmic: reader, previewToken } = await getCosmic()
  try {
    const query = reader.objects
      .find({ type })
      .props(['id', 'slug', 'title', 'type', 'metadata'])
      .depth(1)
      .limit(1000)
    const response = previewToken ? await query.status('any') : await query
    return (response.objects ?? []) as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error(`Failed to fetch ${type}`)
  }
}

export const getRestaurantInfo = cache(async (): Promise<RestaurantInfo | null> => {
  const objects = await findObjects<RestaurantInfo>('restaurant-info')
  return objects[0] ?? null
})

export const getMenuCategories = cache(() => findObjects<MenuCategory>('menu-categories'))

export const getMenuItems = cache(() => findObjects<MenuItem>('menu-items'))