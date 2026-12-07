import type { ReactNode } from 'react'
import { isSet } from '../data/portfolio'

export function Section({ id, title, intro, alt, children }: { id: string; title: string; intro?: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-24 ${alt ? 'bg-section' : ''}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors'
const variants = {
  solid: 'bg-brand text-white hover:bg-accent',
  outline: 'border border-line bg-card text-ink hover:border-accent hover:text-accent',
}

interface LinkButtonProps {
  href: string
  children: ReactNode
  variant?: keyof typeof variants
  download?: boolean
  className?: string
}

/** Renders a link, or a disabled placeholder when the URL has not been set yet. */
export function LinkButton({ href, children, variant = 'solid', download, className = '' }: LinkButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (!isSet(href)) {
    return (
      <span role="link" aria-disabled="true" title="Not set yet. Add it in src/data/portfolio.ts" className={`${cls} cursor-not-allowed opacity-50 hover:bg-card`}>
        {children}
      </span>
    )
  }
  const external = /^https?:/.test(href)
  return (
    <a href={href} className={cls} download={download || undefined} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-line bg-section px-2.5 py-1 text-xs font-medium text-ink">{children}</span>
}
