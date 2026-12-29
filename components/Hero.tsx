import type { ComponentType } from 'react'
import Link from 'next/link'
import ReserveButton from '@/components/ReserveButton'
import { imageUrl, readField, readText } from '@/lib/display'
import type { RestaurantInfo } from '@/types'

const Reserve = ReserveButton as unknown as ComponentType<Record<string, unknown>>

export default function Hero({ info }: { info: RestaurantInfo | null }) {
  const metadata = info?.metadata
  const name = readText(metadata, 'name', 'restaurant_name') || 'Ember & Oak Steakhouse'
  const tagline = readText(metadata, 'tagline')
  const reservationUrl = readText(metadata, 'reservation_url')
  const background = imageUrl(readField(metadata, 'image', 'hero_image'), 2400, 1400)

  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      {background && (
        <img
          src={background}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="eyebrow">Steakhouse</p>
        <h1 className="mt-4 font-serif text-5xl text-cream sm:text-6xl lg:text-7xl">{name}</h1>
        {tagline && <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/80">{tagline}</p>}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {reservationUrl && (
            <Reserve
              url={reservationUrl}
              href={reservationUrl}
              reservationUrl={reservationUrl}
              reservation_url={reservationUrl}
              info={info}
            />
          )}
          <Link href="/menu" className="btn-outline">
            View Menu
          </Link>
        </div>
      </div>
    </section>
  )
}