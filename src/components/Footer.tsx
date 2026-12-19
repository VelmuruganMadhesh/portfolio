import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <div className="brand-mark">{profile.initials}<i /></div>
    <p>© {new Date().getFullYear()} {profile.name}<span>Built with React &amp; TypeScript</span></p>
    <a href="#top" className="footer-top">Back to top <ArrowUpRight size={17} /></a>
  </div></footer>
}
