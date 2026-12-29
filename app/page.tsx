import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import FeaturedItems from '@/components/FeaturedItems'
import AboutSection from '@/components/AboutSection'
import VisitSection from '@/components/VisitSection'
import { getMenuCategories, getMenuItems, getRestaurantInfo } from '@/lib/cosmic'
import { buildSocialMetadata, getSocialContent } from '@/lib/social'
import { groupMenu, isFeatured } from '@/lib/utils'

export async function generateMetadata(): Promise<Metadata> {
  const { name, tagline } = await getSocialContent()

  return buildSocialMetadata({
    siteName: name,
    title: name,
    description: tagline,
    path: '/',
  })
}

export default async function HomePage() {
  const [info, categories, items] = await Promise.all([
    getRestaurantInfo(),
    getMenuCategories(),
    getMenuItems(),
  ])

  const featured = groupMenu(categories, items)
    .flatMap((group) => group.items)
    .filter(isFeatured)
  const aboutImage = categories.find((category) => category.slug === 'steaks')?.metadata?.image

  return (
    <>
      {info && (
        <meta name="cosmic-context" content={JSON.stringify({ object_id: info.id, object_type: 'restaurant-info' })} />
      )}
      <Hero info={info} />
      <FeaturedItems items={featured} />
      <AboutSection info={info} image={aboutImage} />
      <VisitSection info={info} />
    </>
  )
}