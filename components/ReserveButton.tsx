import { getMetafieldValue } from '@/lib/cosmic'
import { safeUrl, telHref } from '@/lib/utils'
import type { RestaurantInfo } from '@/types'

interface ReserveButtonProps {
  info: RestaurantInfo | null
  label?: string
  compact?: boolean
}

export default function ReserveButton({ info, label = 'Reserve a Table', compact = false }: ReserveButtonProps) {
  const url = safeUrl(info?.metadata?.reservation_url)
  const phone = getMetafieldValue(info?.metadata?.phone)
  const href = url ?? (phone ? telHref(phone) : undefined)
  if (!href) return null

  return (
    <a
      href={href}
      {...(url ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn-gold ${compact ? '!px-4 !py-2' : ''}`}
    >
      {label}
    </a>
  )
}