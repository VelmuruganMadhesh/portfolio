import { contact, profile } from '../data/portfolio'
import { Section } from './ui'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid" data-reveal>
        <p className="about-lead">{profile.tagline}</p>
        <div><p className="body-copy">{profile.about}</p>
          <dl className="fact-list">
            <div><dt>Location</dt><dd>{contact.location}</dd></div>
            <div><dt>Target roles</dt><dd>.NET Developer, .NET Full Stack Developer</dd></div>
          </dl>
        </div>
      </div>
    </Section>
  )
}
