import { roles } from '../data/portfolio'
import { Section } from './ui'

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience" alt>
      <ol className="relative ml-2 space-y-10 border-l-2 border-line pl-8">
        {roles.map((r) => (
          <li key={r.title} className="relative">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-bg" />
            <h3 className="text-xl font-bold text-ink">{r.title}</h3>
            <p className="mt-1 text-sm text-muted">{r.company} · {r.period}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-ink marker:text-accent">
              {r.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
