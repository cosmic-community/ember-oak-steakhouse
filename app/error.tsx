'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-serif text-4xl">Something went wrong</h1>
      <p className="mt-4 text-cream/70">We could not load this page. Please try again.</p>
      <button type="button" onClick={reset} className="btn-gold mt-8">
        Try again
      </button>
    </div>
  )
}