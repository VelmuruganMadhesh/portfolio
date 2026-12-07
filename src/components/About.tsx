import { contact, profile } from '../data/portfolio'
import { MapPin } from 'lucide-react'
import { Section } from './ui'

export default function About() {
  return (
    <Section id="about" title="About me" alt>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <p className="max-w-prose text-lg leading-relaxed text-ink">{profile.about}</p>
        <div className="self-start rounded-xl border border-line bg-card p-5 text-sm text-muted">
          <p className="flex items-center gap-2"><MapPin size={16} className="text-accent" /> {contact.location}</p>
          <p className="mt-3">Target roles: .NET Developer, .NET Full Stack Developer</p>
        </div>
      </div>
    </Section>
  )
}
