import { ArrowDownRight, ArrowRight, Download, Github, Linkedin } from 'lucide-react'
import { contact, profile, resumePath } from '../data/portfolio'
import { LinkButton } from './ui'

function LabDrawing() {
  return (
    <div className="lab-drawing" aria-hidden="true">
      <div className="drawing-top"><span>FIG. 01</span><span>ENGINEERING STUDY</span></div>
      <svg className="chip-svg" viewBox="0 0 440 380" fill="none">
        <defs>
          <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M 22 0 L 0 0 0 22" fill="none" stroke="currentColor" strokeWidth=".65" opacity=".24" /></pattern>
          <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="currentColor" strokeWidth=".7" opacity=".55" /></pattern>
        </defs>
        <rect x="0" y="0" width="440" height="380" fill="url(#grid)" />
        <g stroke="currentColor" opacity=".35" strokeWidth="1">
          <path d="M20 190H420M220 12V368" strokeDasharray="4 5" />
          <circle cx="220" cy="190" r="145" strokeDasharray="3 7" />
          <circle cx="220" cy="190" r="105" />
          <path d="M18 28h16M26 20v16M406 352h16M414 344v16" />
        </g>
        <g className="chip-stack" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M79 222l141-73 141 73-141 75z" fill="var(--surface)" />
          <path d="M79 222v10l141 75 141-75v-10M220 297v10" fill="url(#hatch)" />
          <path d="M95 205l125-65 125 65-125 66z" fill="var(--surface)" />
          <path d="M95 205v8l125 66 125-66v-8M220 271v8" fill="url(#hatch)" />
          <path d="M79 174l141-73 141 73-141 75z" fill="var(--surface)" />
          <path d="M79 174v10l141 75 141-75v-10M220 249v10" fill="url(#hatch)" />
          <path d="M102 172l118-61 118 61-118 63z" strokeWidth="1" />
          <path d="M123 170l97-50 97 50-97 51z" strokeWidth="1" />
          <path d="M144 169l76-39 76 39-76 40z" fill="var(--accent)" stroke="var(--accent)" />
          <g transform="translate(220 169) scale(1 .52) rotate(45)"><text x="0" y="10" textAnchor="middle" fill="var(--accent-ink)" stroke="none" fontSize="34" fontWeight="800" fontFamily="monospace">VM</text></g>
          <path d="M79 151l141-73 141 73-141 75z" opacity=".55" strokeDasharray="3 4" />
          <path d="M111 130l-27-17H42M328 204l36 22h42M220 77V43h61" strokeWidth="1" />
          <circle cx="111" cy="130" r="3" fill="var(--accent)" /><circle cx="328" cy="204" r="3" fill="var(--accent)" />
        </g>
        <g fill="currentColor" fontFamily="monospace" fontSize="10"><text x="42" y="106">INPUT</text><text x="367" y="241">OUTPUT</text><text x="286" y="46">CORE</text></g>
      </svg>
      <div className="drawing-bottom"><span>VM / CORE ARCHITECTURE</span><span className="signal"><i /> ACTIVE</span></div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="shell">
        <div className="hero-kicker"><span className="index-square" /> PERSONAL PORTFOLIO <span className="kicker-line" /> SOFTWARE ENGINEERING</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1><span>Velmurugan</span><span>Madhesh<span className="hero-period">.</span></span></h1>
            <div className="hero-role"><span className="role-bar" /> Software Developer</div>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <LinkButton href="#projects">Explore projects <ArrowRight size={17} /></LinkButton>
              <LinkButton href={resumePath} download variant="outline"><Download size={16} /> Resume</LinkButton>
            </div>
            <div className="hero-social">
              <a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
              <a href={contact.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
            </div>
          </div>
          <LabDrawing />
        </div>
        <div className="hero-baseline">
          <a href="#about" className="scroll-cue"><ArrowDownRight size={17} /> SCROLL TO EXPLORE</a>
          <span>{contact.location}</span>
          <span className="availability"><i /> {profile.availability}</span>
        </div>
      </div>
    </section>
  )
}
