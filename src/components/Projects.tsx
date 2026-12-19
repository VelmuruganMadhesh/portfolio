import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import { Section } from './ui'

function ProjectDiagram({ index }: { index: number }) {
  return <div className={'project-diagram diagram-' + index} aria-hidden="true">
    <span className="diagram-label">FIG. 0{index + 1} / {['ANNOTATION', 'VOICE PIPELINE', 'TRANSLATION', 'BOOKING'][index] || 'SYSTEM'}</span>
    <svg viewBox="0 0 340 170" fill="none">
      <g stroke="currentColor" strokeWidth="1.3">
        {index === 0 ? <>
          <rect x="55" y="23" width="230" height="124" rx="2" />
          <path d="M55 123l61-50 40 32 37-40 92 58" opacity=".55" />
          <rect x="101" y="44" width="72" height="63" strokeDasharray="4 3" />
          <rect x="191" y="57" width="54" height="65" />
          {[ [101,44], [173,44], [101,107], [173,107], [191,57], [245,122] ].map(([x,y]) => <rect key={x+':'+y} x={x-3} y={y-3} width="6" height="6" fill="var(--accent)" />)}
        </> : index === 1 ? <>
          <path d="M18 86h18l7-25 9 54 10-76 11 91 9-57 8 26 10-13h19" />
          <path d="M119 86h25m-5-5 5 5-5 5M200 86h25m-5-5 5 5-5 5" />
          <rect x="145" y="61" width="55" height="50" /><rect x="225" y="61" width="91" height="50" />
          <g fill="currentColor" stroke="none" fontSize="10" fontFamily="monospace"><text x="150" y="90">ASR</text><text x="232" y="90">RESPONSE</text></g>
        </> : index === 2 ? <>
          <rect x="35" y="40" width="104" height="90" /><rect x="201" y="40" width="104" height="90" />
          <path d="M139 85h62m-8-7 8 7-8 7M50 60h69M50 72h52M50 84h62M216 60h69M216 72h52M216 84h62" />
        </> : <>
          <rect x="68" y="24" width="204" height="123" /><path d="M68 48h204M119 48v99M170 48v99M221 48v99M68 81h204M68 114h204" />
          <path d="m182 96 8 8 16-17" strokeWidth="3" />
        </>}
      </g>
    </svg>
  </div>
}

export default function Projects() {
  const [expanded, setExpanded] = useState<number | null>(null)
  return (
    <Section id="projects" title="Selected work">
      <div className="project-list">
        {projects.map((p, i) => <article className="project-entry" key={p.title} data-reveal>
          <ProjectDiagram index={i} />
          <div className="project-copy">
            <span className="eyebrow">PROJECT / 0{i + 1}</span>
            <h3>{p.title}</h3>
            <p className="body-copy">{p.description}</p>
            <div className="project-tech">{p.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div>
            {(p.highlights?.length || p.github || p.demo) && <>
              <button className="detail-toggle" aria-expanded={expanded === i} aria-controls={'project-detail-' + i} onClick={() => setExpanded(expanded === i ? null : i)}>
                {expanded === i ? 'Close details' : 'Project details'} <ArrowDownRight size={16} />
              </button>
              <div id={'project-detail-' + i} hidden={expanded !== i} className="project-detail">
                {p.highlights && <ul>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
                {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
              </div>
            </>}
          </div>
        </article>)}
      </div>
    </Section>
  )
}

