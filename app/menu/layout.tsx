import type { Metadata } from 'next'
import { buildSocialMetadata, getSocialContent } from '@/lib/social'

export async function generateMetadata(): Promise<Metadata> {
  const { name, tagline } = await getSocialContent()

  return buildSocialMetadata({
    siteName: name,
    title: `Menu | ${name}`,
    description: `Explore the menu at ${name}. ${tagline}`,
    path: '/menu',
  })
}

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children
}