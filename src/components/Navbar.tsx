import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, profile } from '../data/portfolio'

export default function Navbar({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const [open, setOpen] = useState(false)
  const link = 'rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-accent'
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-bold text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-xs text-white">{profile.initials}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <li key={n}><a className={link} href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={onToggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink hover:border-accent">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-bg px-5 py-3 lg:hidden">
          {navItems.map((n) => (
            <li key={n}><a onClick={() => setOpen(false)} className={`${link} block`} href={`#${n.toLowerCase()}`}>{n}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
