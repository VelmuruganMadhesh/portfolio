import { useState, type FormEvent } from 'react'
import { CheckCircle2, AlertCircle, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { contact, formEndpoint, isSet } from '../data/portfolio'
import { Section } from './ui'

type Fields = { name: string; email: string; subject: string; message: string }
const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(v: Fields): Partial<Fields> {
  const e: Partial<Fields> = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return setStatus(null)
    if (!formEndpoint) {
      return setStatus({ ok: false, text: 'The contact form is not connected to an email service yet. Please email me directly using the address shown here.' })
    }
    setBusy(true)
    try {
      const res = await fetch(formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error()
      setStatus({ ok: true, text: 'Message sent. Thank you, I will reply soon.' })
      setValues(empty)
    } catch {
      setStatus({ ok: false, text: 'Your message could not be sent. Check your connection and try again.' })
    } finally {
      setBusy(false)
    }
  }

  const field = (key: keyof Fields, label: string, type = 'text') => {
    const cls = `mt-1.5 w-full rounded-lg border bg-bg px-3.5 py-2.5 text-ink ${errors[key] ? 'border-red-500' : 'border-line'}`
    const props = { id: key, name: key, value: values[key], 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `${key}-err` : undefined, onChange: (e: { target: { value: string } }) => setValues({ ...values, [key]: e.target.value }) }
    return (
      <div>
        <label htmlFor={key} className="text-sm font-medium text-ink">{label}</label>
        {key === 'message' ? <textarea rows={5} className={cls} {...props} /> : <input type={type} className={cls} {...props} />}
        {errors[key] && <p id={`${key}-err`} className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[key]}</p>}
      </div>
    )
  }

  const item = 'flex items-center gap-3 text-ink'
  return (
    <Section id="contact" title="Contact" intro="Open to .NET Developer and .NET Full Stack Developer roles." alt>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-4">
          <li className={item}><Mail size={18} className="text-accent" /><a className="hover:text-accent" href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li className={item}><MapPin size={18} className="text-accent" />{contact.location}</li>
          {([['LinkedIn', contact.linkedin, Linkedin], ['GitHub', contact.github, Github]] as const).map(([n, url, Icon]) => (
            <li key={n} className={item}>
              <Icon size={18} className="text-accent" />
              {isSet(url) ? <a className="hover:text-accent" href={url} target="_blank" rel="noopener noreferrer">{n}</a> : <span className="text-muted">{n} URL placeholder</span>}
            </li>
          ))}
        </ul>
        <form onSubmit={submit} noValidate className="space-y-5 rounded-xl border border-line bg-card p-6">
          <div className="grid gap-5 sm:grid-cols-2">{field('name', 'Name')}{field('email', 'Email', 'email')}</div>
          {field('subject', 'Subject')}
          {field('message', 'Message')}
          <button disabled={busy} className="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent disabled:opacity-60">
            {busy ? 'Sending…' : 'Send message'}
          </button>
          {status && (
            <p role="status" className={`flex items-start gap-2 rounded-lg p-3 text-sm ${status.ok ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-red-500/10 text-red-700 dark:text-red-300'}`}>
              {status.ok ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />} {status.text}
            </p>
          )}
        </form>
      </div>
    </Section>
  )
}
