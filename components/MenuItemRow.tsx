import RichText from '@/components/RichText'
import { formatPrice, imageUrl, readField, readText, toTags } from '@/lib/display'
import type { MenuItem } from '@/types'

export default function MenuItemRow({ item }: { item: MenuItem }) {
  const image = imageUrl(readField(item.metadata, 'image', 'photo'), 320, 320)
  const description = readText(item.metadata, 'description')
  const price = formatPrice(readField(item.metadata, 'price'))
  const tags = toTags(readField(item.metadata, 'dietary_tags', 'tags', 'dietary'))

  return (
    <li className="flex gap-4 py-6 sm:gap-6">
      {image && (
        <img
          src={image}
          alt={item.title}
          width={160}
          height={160}
          loading="lazy"
          className="h-20 w-20 shrink-0 object-cover sm:h-28 sm:w-28"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-xl">{item.title}</h3>
          {price && <span className="shrink-0 text-gold">{price}</span>}
        </div>
        {description && <RichText content={description} className="mt-2 text-sm text-cream/70" />}
        {tags.length > 0 && (
          <ul aria-label="Dietary tags" className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="border border-gold/40 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}