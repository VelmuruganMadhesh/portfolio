import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolio'
import { Section } from './ui'

export default function Education() {
  return <Section id="education" title="Education">
    <div className="education-list">
      {education.map((e, i) => <article className="education-row" key={e.title} data-reveal>
        <div className="education-icon"><GraduationCap size={22} /></div>
        <div><span className="eyebrow">ACADEMIC RECORD / 0{i + 1}</span><h3>{e.title}</h3><p className="body-copy">{e.school}</p>{e.detail && <p className="eyebrow">{e.detail}</p>}</div>
        <div className="education-score"><strong>{e.score}</strong><span>Percentage</span></div>
      </article>)}
    </div>
  </Section>
}
