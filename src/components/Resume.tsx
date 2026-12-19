import { useEffect, useState } from 'react'
import { Download, Eye } from 'lucide-react'
import { resumePath } from '../data/portfolio'
import { LinkButton, Section } from './ui'

export default function Resume() {
  const [exists, setExists] = useState<boolean | null>(null)
  const [preview, setPreview] = useState(false)
  useEffect(() => {
    fetch(resumePath, { method: 'HEAD' })
      .then(r => setExists(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setExists(false))
  }, [])
  return <Section id="resume" title="Resume">
    <div className="resume-panel" data-reveal>
      <div><span className="eyebrow">DOCUMENT / PDF</span><p className="body-copy">Preview or download my professional resume.</p></div>
      <div className="hero-actions">
        <LinkButton href={resumePath} download><Download size={16} /> Download PDF</LinkButton>
        <button className="action action-outline" disabled={exists === false} onClick={() => setPreview(!preview)} aria-expanded={preview}><Eye size={16} /> {preview ? 'Hide preview' : 'Preview'}</button>
      </div>
    </div>
    {exists === false && <p className="body-copy">Resume preview is currently unavailable.</p>}
    {preview && exists && <iframe className="resume-frame" src={resumePath} title="Resume PDF preview" />}
  </Section>
}
