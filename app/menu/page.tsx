import type { Metadata } from 'next'
import CategoryNav from '@/components/CategoryNav'
import MenuItemRow from '@/components/MenuItemRow'
import ReserveButton from '@/components/ReserveButton'
import { getMenuCategories, getMenuItems, getMetafieldValue, getRestaurantInfo } from '@/lib/cosmic'
import { groupMenu, imageUrl } from '@/lib/utils'

export const metadata: Metadata = { title: 'Menu' }

export default async function MenuPage() {
  const [info, categories, items] = await Promise.all([
    getRestaurantInfo(),
    getMenuCategories(),
    getMenuItems(),
  ])
  const groups = groupMenu(categories, items)

  return (
    <div className="pt-20">
      <header className="px-6 py-16 text-center sm:py-24">
        <p className="eyebrow">From the oak fire</p>
        <h1 className="mt-4 font-serif text-5xl sm:text-6xl">Our Menu</h1>
        <div className="mx-auto mt-8 h-px w-24 bg-gold" />
      </header>

      {groups.length === 0 ? (
        <p className="px-6 pb-24 text-center text-cream/70">Our menu is being prepared. Please check back soon.</p>
      ) : (
        <>
          <CategoryNav categories={groups.map((group) => group.category)} />
          <div className="mx-auto max-w-6xl px-6">
            {groups.map(({ category, items: categoryItems }) => {
              const banner = imageUrl(category.metadata?.image, 2400, 720)
              const description = getMetafieldValue(category.metadata?.description)
              return (
                <section key={category.id} id={category.slug} className="scroll-mt-40 py-16">
                  {banner && (
                    <img
                      src={banner}
                      alt=""
                      width={1200}
                      height={360}
                      loading="lazy"
                      className="mb-10 h-44 w-full object-cover sm:h-64"
                    />
                  )}
                  <div className="text-center">
                    <h2 className="font-serif text-4xl text-gold">{category.title}</h2>
                    {description && <p className="mx-auto mt-3 max-w-xl text-cream/70">{description}</p>}
                  </div>
                  <ul className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-2">
                    {categoryItems.map((item) => (
                      <MenuItemRow key={item.id} item={item} />
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </>
      )}

      <div className="border-t border-gold/20 px-6 py-20 text-center">
        <h2 className="font-serif text-3xl">Join us at the table</h2>
        <div className="mt-8">
          <ReserveButton info={info} />
        </div>
      </div>
    </div>
  )
}