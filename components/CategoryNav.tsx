import type { MenuCategory } from '@/types'

export default function CategoryNav({ categories }: { categories: MenuCategory[] }) {
  if (categories.length === 0) return null

  return (
    <nav aria-label="Menu categories" className="border-y border-gold/20">
      <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3 px-6 py-4">
        {categories.map((category) => (
          <li key={category.id}>
            <a
              href={`#${category.slug}`}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-gold"
            >
              {category.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}