import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-4xl">This table isn&apos;t set</h1>
      <Link href="/" className="btn-outline mt-8">
        Return home
      </Link>
    </div>
  )
}