'use client'

import { useEffect, useState } from 'react'

export default function CosmicBadge({ bucketSlug }: { bucketSlug: string }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(!localStorage.getItem('cosmic-badge-dismissed'))
  }, [])

  if (!isVisible) return null

  const href = `https://www.cosmicjs.com?utm_source=bucket_${encodeURIComponent(bucketSlug)}&utm_medium=referral&utm_campaign=app_badge&utm_content=built_with_cosmic`

  const dismiss = () => {
    localStorage.setItem('cosmic-badge-dismissed', 'true')
    setIsVisible(false)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-gold/30 bg-surface shadow-lg">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-cream/80 transition-colors hover:text-gold"
      >
        <img
          src="https://cdn.cosmicjs.com/b67de7d0-c810-11ed-b01d-23d7b265c299-logo508x500.svg"
          alt=""
          width={16}
          height={16}
        />
        Built with Cosmic
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss badge"
        className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-gold/30 bg-ink text-xs text-cream"
      >
        ×
      </button>
    </div>
  )
}