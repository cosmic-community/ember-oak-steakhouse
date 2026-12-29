import Link from 'next/link'
import { formatPrice, imageUrl, readField } from '@/lib/display'
import type { MenuItem } from '@/types'

export default function FeaturedItems({ items }: { items: MenuItem[] }) {
  if (items.length === 0) return null

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="text-center">
        <p className="eyebrow">From the Fire</p>
        <h2 className="mt-3 font-serif text-4xl">Featured Dishes</h2>
      </div>
      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const image = imageUrl(readField(item.metadata, 'image', 'photo'), 800, 600)
          const price = formatPrice(readField(item.metadata, 'price'))

          return (
            <li key={item.id}>
              <Link href="/menu" className="group block h-full bg-surface">
                {image && (
                  <img
                    src={image}
                    alt={item.title}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-opacity group-hover:opacity-85"
                  />
                )}
                <div className="flex items-baseline justify-between gap-4 p-5">
                  <h3 className="font-serif text-xl group-hover:text-gold">{item.title}</h3>
                  {price && <span className="shrink-0 text-gold">{price}</span>}
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
      <div className="mt-12 text-center">
        <Link href="/menu" className="btn-outline">
          Full Menu
        </Link>
      </div>
    </section>
  )
}