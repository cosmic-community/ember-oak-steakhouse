import { getMetafieldValue } from '@/lib/cosmic'
import { safeUrl } from '@/lib/utils'
import type { RestaurantInfo } from '@/types'

export default function Footer({ info }: { info: RestaurantInfo | null }) {
  const name = getMetafieldValue(info?.metadata?.name) || 'Ember & Oak Steakhouse'
  const address = getMetafieldValue(info?.metadata?.address)
  const links = info?.metadata?.social_links ?? []

  return (
    <footer className="border-t border-gold/20 bg-surface px-6 pb-28 pt-14 text-center">
      <p className="font-serif text-2xl">{name}</p>
      {address && <p className="mt-3 text-sm text-cream/60">{address}</p>}
      <ul className="mt-6 flex flex-wrap justify-center gap-6">
        {links.map((link, index) => {
          const url = safeUrl(link.url)
          if (!url) return null
          return (
            <li key={`${url}-${index}`}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="eyebrow hover:text-gold-light">
                {getMetafieldValue(link.platform) || 'Follow'}
              </a>
            </li>
          )
        })}
      </ul>
      <p className="mt-8 text-xs text-cream/40">© {new Date().getFullYear()} {name}</p>
    </footer>
  )
}