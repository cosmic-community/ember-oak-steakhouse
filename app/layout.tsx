import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import { getMetafieldValue, getRestaurantInfo } from '@/lib/cosmic'
import { SITE_URL } from '@/lib/social'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const info = await getRestaurantInfo().catch(() => null)
  const name = getMetafieldValue(info?.metadata?.name) || 'Ember & Oak Steakhouse'
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: name, template: `%s | ${name}` },
    description: getMetafieldValue(info?.metadata?.tagline) || 'Prime steaks and open-fire cooking.',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const info = await getRestaurantInfo().catch(() => null)

  return (
    <html lang="en">
      <head>
        <link rel="agent" href="https://ember-oak-steakhouse.cosmic.site/agent.txt" />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥩</text></svg>"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6b342bcfd415d7a7bf9fe24c"></script>
      </head>
      <body>
        <Header info={info} />
        <main>{children}</main>
        <Footer info={info} />
        <CosmicBadge bucketSlug={process.env.COSMIC_BUCKET_SLUG ?? ''} />
      </body>
    </html>
  )
}