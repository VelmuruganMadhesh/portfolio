import { useEffect, useState } from 'react'
import { Download, Eye } from 'lucide-react'
import { resumePath } from '../data/portfolio'
import { LinkButton, Section } from './ui'

export default function Resume() {
  const [exists, setExists] = useState<boolean | null>(null)

  useEffect(() => {
    fetch(resumePath, { method: 'HEAD' })
      .then((r) => setExists(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setExists(false))
  }, [])

  return (
    <Section id="resume" title="Resume" intro="Preview or download my resume as a PDF.">
      <div className="mb-6 flex flex-wrap gap-3">
        <LinkButton href={resumePath} download><Download size={16} /> Download Resume</LinkButton>
        <LinkButton href={resumePath} variant="outline"><Eye size={16} /> View Resume</LinkButton>
      </div>
      {exists ? (
        <iframe src={resumePath} title="Resume PDF preview" className="h-[640px] w-full rounded-xl border border-line bg-card" />
      ) : (
        <div className="rounded-xl border border-dashed border-line bg-section p-8 text-sm text-muted">
          {exists === null
            ? 'Checking for resume…'
            : <>No resume found at <code className="rounded bg-card px-1.5 py-0.5 text-ink">{resumePath}</code>. Place your PDF in the <code className="rounded bg-card px-1.5 py-0.5 text-ink">public</code> folder or set <code className="rounded bg-card px-1.5 py-0.5 text-ink">VITE_RESUME_PATH</code>.</>}
        </div>
      )}
    </Section>
  )
}
