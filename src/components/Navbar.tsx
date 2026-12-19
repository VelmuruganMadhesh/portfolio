import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'

export default function Navbar({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  useEffect(() => {
    const update = () => {
      let current = 'top'
      for (const item of navItems) {
        const el = document.getElementById(item.toLowerCase())
        if (el && el.getBoundingClientRect().top <= 150) current = item.toLowerCase()
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.initials}<i /></span>
          <span className="brand-name">VELMURUGAN<span> / DEV LAB</span></span>
        </a>
        <ul className={'nav-links' + (open ? ' open' : '')} id="mobile-menu">
          {navItems.map((n) => <li key={n}><a href={'#' + n.toLowerCase()} aria-current={active === n.toLowerCase() ? 'location' : undefined} onClick={() => setOpen(false)}>{n}</a></li>)}
        </ul>
        <div className="nav-controls">
          <button className="icon-button" onClick={onToggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
    </header>
  )
}
