import { motion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'
import { contact, profile, resumePath } from '../data/portfolio'
import { LinkButton } from './ui'

/** The VM avatar is framed like a bounding box, a nod to the PTLabel annotation work. */
function Avatar() {
  const handle = 'absolute h-2.5 w-2.5 border-2 border-accent bg-bg'
  return (
    <div className="relative mx-auto h-56 w-56 sm:h-64 sm:w-64" aria-hidden="true">
      <div className="absolute inset-0 border-2 border-accent/70" />
      {['-left-1.5 -top-1.5', '-right-1.5 -top-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map((p) => (
        <span key={p} className={`${handle} ${p}`} />
      ))}
      <span className="absolute -top-7 left-0 bg-accent px-2 py-1 text-xs font-semibold text-white">developer</span>
      <div className="absolute inset-4 grid place-items-center bg-brand text-6xl font-extrabold tracking-tight text-white sm:text-7xl">{profile.initials}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-section px-3 py-1 text-sm font-medium text-ink">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> {profile.availability}
        </p>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-lg font-semibold text-accent">{profile.headline}</p>
        <p className="mt-5 text-xl text-ink">“{profile.tagline}”</p>
        <p className="mt-4 max-w-xl text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href={resumePath} download>Download Resume</LinkButton>
          <LinkButton href="#projects" variant="outline">View Projects</LinkButton>
          <LinkButton href="#contact" variant="outline">Contact Me</LinkButton>
        </div>
        <div className="mt-6 flex gap-3">
          <LinkButton href={contact.linkedin} variant="outline"><Linkedin size={16} /> LinkedIn</LinkButton>
          <LinkButton href={contact.github} variant="outline"><Github size={16} /> GitHub</LinkButton>
        </div>
      </motion.div>
      <Avatar />
    </section>
  )
}
