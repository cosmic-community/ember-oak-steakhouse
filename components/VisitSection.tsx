import { readField, readText, toLines } from '@/lib/display'
import type { RestaurantInfo } from '@/types'

export default function VisitSection({ info }: { info: RestaurantInfo | null }) {
  if (!info) return null

  const hours = toLines(readField(info.metadata, 'opening_hours', 'hours'))
  const address = readText(info.metadata, 'address')
  const phone = readText(info.metadata, 'phone', 'phone_number')
  const email = readText(info.metadata, 'email', 'contact_email')

  return (
    <section id="visit" className="mx-auto max-w-6xl px-6 py-24">
      <div className="text-center">
        <p className="eyebrow">Visit Us</p>
        <h2 className="mt-3 font-serif text-4xl">Hours &amp; Contact</h2>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {hours.length > 0 && (
          <div className="border border-gold/20 bg-surface p-8">
            <h3 className="font-serif text-2xl text-gold">Opening Hours</h3>
            <ul className="mt-4 space-y-2 text-cream/80">
              {hours.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="border border-gold/20 bg-surface p-8">
          <h3 className="font-serif text-2xl text-gold">Contact</h3>
          <address className="mt-4 space-y-3 break-words not-italic text-cream/80">
            {address && <p className="whitespace-pre-line">{address}</p>}
            {phone && (
              <p>
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-gold">
                  {phone}
                </a>
              </p>
            )}
            {email && (
              <p>
                <a href={`mailto:${email}`} className="hover:text-gold">
                  {email}
                </a>
              </p>
            )}
          </address>
        </div>
      </div>
    </section>
  )
}