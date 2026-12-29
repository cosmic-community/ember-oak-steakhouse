import type { Metadata } from 'next'
import { getMetafieldValue, getRestaurantInfo } from '@/lib/cosmic'

export const SITE_URL = 'https://ember-oak-steakhouse.cosmic.site'
export const OG_IMAGE_PATH = '/opengraph-image'
export const OG_IMAGE_SIZE = { width: 1200, height: 630 }

const DEFAULT_NAME = 'Ember & Oak Steakhouse'
const DEFAULT_TAGLINE = 'Prime steaks and open-fire cooking.'
const HERO_FIELDS = ['hero_image', 'image', 'hero']

export interface SocialContent {
  name: string
  tagline: string
  heroUrl: string | null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function getImageUrl(value: unknown): string | null {
  if (typeof value === 'string') return value.startsWith('https://') ? value : null
  if (!isRecord(value)) return null
  return getImageUrl(value.imgix_url) ?? getImageUrl(value.url)
}

// Request a JPEG crop from imgix, because next/og cannot decode WebP or AVIF
function toOgPhotoUrl(source: string): string | null {
  try {
    const url = new URL(source)
    if (url.hostname === 'cdn.cosmicjs.com') url.hostname = 'imgix.cosmicjs.com'
    url.search = new URLSearchParams({
      w: String(OG_IMAGE_SIZE.width),
      h: String(OG_IMAGE_SIZE.height),
      fit: 'crop',
      fm: 'jpg',
    }).toString()
    return url.toString()
  } catch {
    return null
  }
}

export async function getSocialContent(): Promise<SocialContent> {
  const info: unknown = await getRestaurantInfo().catch(() => null)
  const object = isRecord(info) ? info : {}
  const metadata = isRecord(object.metadata) ? object.metadata : {}

  const source =
    HERO_FIELDS.map((key) => getImageUrl(metadata[key])).find((url) => url !== null) ??
    getImageUrl(object.thumbnail)

  return {
    name: getMetafieldValue(metadata.name) || DEFAULT_NAME,
    tagline: getMetafieldValue(metadata.tagline) || DEFAULT_TAGLINE,
    heroUrl: source ? toOgPhotoUrl(source) : null,
  }
}

interface SocialMetadataOptions {
  siteName: string
  title: string
  description: string
  path: string
}

export function buildSocialMetadata({
  siteName,
  title,
  description,
  path,
}: SocialMetadataOptions): Pick<Metadata, 'openGraph' | 'twitter'> {
  const alt = `${siteName}: restaurant name and tagline in warm gold on a dark steakhouse backdrop`

  return {
    openGraph: {
      title,
      description,
      url: path,
      type: 'website',
      siteName,
      images: [{ url: OG_IMAGE_PATH, ...OG_IMAGE_SIZE, alt, type: 'image/png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: OG_IMAGE_PATH, alt }],
    },
  }
}