import type { ReactNode } from 'react'
import { isSet } from '../data/portfolio'

const indices: Record<string, string> = { about: '01', skills: '02', experience: '03', projects: '04', education: '05', resume: '06', contact: '07' }

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id + '-title'} className={'section section-' + id}>
      <div className="shell">
        <div className="section-heading" data-reveal>
          <span className="section-index"><span className="index-square" /> {indices[id]} / {id.toUpperCase()}</span>
          <h2 id={id + '-title'}>{title}<span className="heading-dot">.</span></h2>
          {intro && <p>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

interface LinkButtonProps {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline'
  download?: boolean
  className?: string
}

export function LinkButton({ href, children, variant = 'solid', download, className = '' }: LinkButtonProps) {
  const cls = 'action action-' + variant + ' ' + className
  if (!isSet(href)) return <span role="link" aria-disabled="true" className={cls + ' disabled'}>{children}</span>
  const external = /^https?:/.test(href)
  return <a href={href} className={cls} download={download || undefined} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>
}
