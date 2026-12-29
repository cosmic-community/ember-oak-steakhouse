const HTML_PATTERN = /<\/?[a-z][^>]*>/i
const ALLOWED_TAG = /^<(\/?)(p|br|strong|b|em|i|ul|ol|li|h1|h2|h3|h4|blockquote)(\s[^>]*)?\/?>$/i

// Keeps only basic formatting tags and drops every attribute.
function sanitizeHtml(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, '')
    .split(/(<[^<>]*>)/)
    .map((part, index) => {
      // Odd indexes are tags, even indexes are text.
      if (index % 2 === 0) return part.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      const match = part.match(ALLOWED_TAG)
      if (!match) return ''
      const slash = match[1] ?? ''
      const name = (match[2] ?? '').toLowerCase()
      return `<${slash}${name === 'h1' || name === 'h2' ? 'h3' : name}>`
    })
    .join('')
}

export default function RichText({ content, className = '' }: { content: string; className?: string }) {
  const classes = `space-y-4 leading-relaxed [&_h3]:font-serif [&_h3]:text-2xl [&_li]:ml-5 [&_ul]:list-disc [&_ol]:list-decimal ${className}`

  if (HTML_PATTERN.test(content)) {
    return <div className={classes} dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }} />
  }

  return (
    <div className={classes}>
      {content
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.replace(/^#{1,6}\s+/gm, '').replace(/\*\*/g, '').trim())
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
    </div>
  )
}