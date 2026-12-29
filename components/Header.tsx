import Link from 'next/link'
import ReserveButton from '@/components/ReserveButton'
import { getMetafieldValue } from '@/lib/cosmic'
import type { RestaurantInfo } from '@/types'

export default function Header({ info }: { info: RestaurantInfo | null }) {
  const name = getMetafieldValue(info?.metadata?.name) || 'Ember & Oak Steakhouse'
  const link = 'text-xs uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-gold'

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/15 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="min-w-0 font-serif text-base leading-tight text-cream sm:text-xl">
          {name}
        </Link>
        <nav className="flex shrink-0 items-center gap-4 sm:gap-8" aria-label="Main">
          <Link href="/#about" className={`hidden md:block ${link}`}>About</Link>
          <Link href="/menu" className={link}>Menu</Link>
          <Link href="/#visit" className={`hidden md:block ${link}`}>Visit</Link>
          <ReserveButton info={info} label="Reserve" compact />
        </nav>
      </div>
    </header>
  )
}