import { motion } from 'framer-motion'
import { Github, Image, ExternalLink } from 'lucide-react'
import { projects } from '../data/portfolio'
import { Badge, LinkButton, Section } from './ui'

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="Screenshots and links are placeholders until you add them in src/data/portfolio.ts.">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <motion.article key={p.title} whileHover={{ y: -4 }} className="flex flex-col overflow-hidden rounded-xl border border-line bg-card">
            <div className="grid h-40 place-items-center border-b border-dashed border-line bg-section text-muted" role="img" aria-label="Project screenshot placeholder">
              <span className="flex items-center gap-2 text-sm"><Image size={18} /> Screenshot placeholder</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.length ? p.tech.map((t) => <Badge key={t}>{t}</Badge>) : <span className="text-xs text-muted">Technology stack to be added.</span>}
              </div>
              <div className="mt-5 flex gap-2">
                <LinkButton href={p.github} variant="outline" className="flex-1 !px-3"><Github size={16} /> GitHub</LinkButton>
                <LinkButton href={p.demo} variant="outline" className="flex-1 !px-3"><ExternalLink size={16} /> Live demo</LinkButton>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
