import { useState } from 'react'
import { skillGroups } from '../data/portfolio'
import { Badge, Section } from './ui'

export default function Skills() {
  const [active, setActive] = useState('All')
  const tabs = ['All', ...skillGroups.map((g) => g.title)]
  const shown = active === 'All' ? skillGroups : skillGroups.filter((g) => g.title === active)
  return (
    <Section id="skills" title="Technical skills" intro="Grouped by area. Select a category to filter.">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
        {tabs.map((t) => (
          <button key={t} onClick={() => setActive(t)} aria-pressed={active === t}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${active === t ? 'border-brand bg-brand text-white' : 'border-line text-muted hover:border-accent hover:text-accent'}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((g) => (
          <article key={g.title} className="rounded-xl border border-line bg-card p-6 transition-colors hover:border-accent">
            <h3 className="font-bold text-ink">{g.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">{g.items.map((i) => <Badge key={i}>{i}</Badge>)}</div>
          </article>
        ))}
      </div>
    </Section>
  )
}
