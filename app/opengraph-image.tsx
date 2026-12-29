import { ImageResponse } from 'next/og'
import { getSocialContent, OG_IMAGE_SIZE } from '@/lib/social'

export const dynamic = 'force-dynamic'
export const alt = 'Ember & Oak Steakhouse social preview'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

async function loadPhoto(url: string | null): Promise<string | null> {
  if (!url) return null
  try {
    const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(5000) })
    const type = response.headers.get('content-type')?.split(';')[0]
    if (!response.ok || (type !== 'image/jpeg' && type !== 'image/png')) return null
    const data = Buffer.from(await response.arrayBuffer()).toString('base64')
    return `data:${type};base64,${data}`
  } catch {
    return null
  }
}

export default async function OpenGraphImage() {
  const { name, tagline, heroUrl } = await getSocialContent()
  const photo = await loadPhoto(heroUrl)

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          position: 'relative',
          width: '100%',
          height: '100%',
          backgroundColor: '#0b0908',
        }}
      >
        {photo && (
          <img
            src={photo}
            alt=""
            width={size.width}
            height={size.height}
            style={{ position: 'absolute', top: 0, left: 0, objectFit: 'cover' }}
          />
        )}
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: 'linear-gradient(to bottom, rgba(11,9,8,0.65), rgba(11,9,8,0.88))',
          }}
        />
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 32,
            left: 32,
            width: 1136,
            height: 566,
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid rgba(201,164,92,0.6)',
            padding: 60,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              maxWidth: 1000,
              fontSize: 76,
              lineHeight: 1.15,
              color: '#e3c586',
            }}
          >
            {name}
          </div>
          <div style={{ display: 'flex', width: 120, height: 3, margin: '36px 0', backgroundColor: '#c9a45c' }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              maxWidth: 900,
              fontSize: 34,
              lineHeight: 1.4,
              color: '#f2eadc',
            }}
          >
            {tagline.length > 140 ? `${tagline.slice(0, 137)}...` : tagline}
          </div>
        </div>
      </div>
    ),
    size,
  )
}