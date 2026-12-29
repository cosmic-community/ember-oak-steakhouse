import RichText from '@/components/RichText'
import { imageUrl, readText } from '@/lib/display'
import type { CosmicImage, RestaurantInfo } from '@/types'

interface AboutSectionProps {
  info: RestaurantInfo | null
  image: CosmicImage | null | undefined
}

export default function AboutSection({ info, image }: AboutSectionProps) {
  const about = readText(info?.metadata, 'about_text', 'about', 'about_us', 'story', 'description')
  const photo = imageUrl(image, 1200, 1400)

  if (!about && !photo) return null

  return (
    <section id="about" className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 font-serif text-4xl">About Us</h2>
          {about && <RichText content={about} className="mt-6 text-cream/80" />}
        </div>
        {photo && (
          <img
            src={photo}
            alt="A taste of our kitchen"
            width={1200}
            height={1400}
            loading="lazy"
            className="aspect-[6/7] w-full border border-gold/20 object-cover"
          />
        )}
      </div>
    </section>
  )
}