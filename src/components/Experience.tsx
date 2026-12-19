import { roles } from '../data/portfolio'
import { Section } from './ui'

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <ol className="timeline">
        {roles.map((r, i) => <li key={r.title} data-reveal>
          <div className="timeline-date"><span className="index-square" /> {r.period}</div>
          <div className="timeline-content"><p className="eyebrow">{r.company}</p><h3>{r.title}</h3>
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <span className="timeline-number" aria-hidden="true">0{i + 1}</span>
        </li>)}
      </ol>
    </Section>
  )
}
