import { useState } from 'react'
import { skillGroups } from '../data/portfolio'
import { Section } from './ui'

export default function Skills() {
  const [active, setActive] = useState('All')
  const tabs = ['All', ...skillGroups.map((g) => g.title)]
  const shown = active === 'All' ? skillGroups : skillGroups.filter((g) => g.title === active)
  return (
    <Section id="skills" title="Technical toolkit">
      <div className="filter-row" role="group" aria-label="Filter skills by category">
        {tabs.map((t) => <button key={t} aria-pressed={active === t} onClick={() => setActive(t)}>{t}</button>)}
      </div>
      <div className="skill-matrix" data-reveal>
        {shown.map((g) => <article className="skill-row" key={g.title}>
          <span className="row-no">{String(skillGroups.indexOf(g) + 1).padStart(2, '0')}</span>
          <h3>{g.title}</h3>
          <div className="skill-items">{g.items.map((i) => <span key={i}>{i}</span>)}</div>
        </article>)}
      </div>
    </Section>
  )
}
