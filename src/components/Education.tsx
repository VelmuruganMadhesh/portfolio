import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import { Section } from './ui'

export default function Education() {
  return (
    <Section id="education" title="Education" alt>
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e) => (
          <article key={e.title} className="rounded-xl border border-line bg-card p-6">
            <GraduationCap className="text-accent" size={24} />
            <h3 className="mt-3 text-lg font-bold text-ink">{e.title}</h3>
            <p className="mt-1 text-muted">{e.school}</p>
            <p className="mt-3 text-sm text-ink">{[e.detail, `Percentage: ${e.score}`].filter(Boolean).join(' · ')}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
