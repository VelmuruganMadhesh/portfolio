import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind CSS.
    </footer>
  )
}
