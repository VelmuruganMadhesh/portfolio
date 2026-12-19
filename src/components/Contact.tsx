import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { contact, formEndpoint } from '../data/portfolio'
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
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (ev: FormEvent) => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    setStatus('')
    if (Object.keys(found).length) return
    if (!formEndpoint) {
      const subject = encodeURIComponent(values.subject)
      const body = encodeURIComponent(values.message + '\n\n' + values.name + '\n' + values.email)
      window.location.href = 'mailto:' + contact.email + '?subject=' + subject + '&body=' + body
      setStatus('Your email app should open with your message ready to send.')
      return
    }
    setBusy(true)
    try {
      const res = await fetch(formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error()
      setStatus('Message sent. Thank you, I will reply soon.')
      setValues(empty)
    } catch {
      setStatus('Your message could not be sent. Please try again or email me directly.')
    } finally { setBusy(false) }
  }
  const field = (key: keyof Fields, label: string, type = 'text') => {
    const props = { id: key, name: key, value: values[key], 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? key + '-err' : undefined, onChange: (e: { target: { value: string } }) => setValues({ ...values, [key]: e.target.value }) }
    return <div className="form-field"><label htmlFor={key}>{label}</label>
      {key === 'message' ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
      {errors[key] && <p id={key + '-err'} className="field-error">{errors[key]}</p>}
    </div>
  }
  return <Section id="contact" title="Get in touch">
    <div className="contact-grid">
      <div><p className="about-lead">Open to .NET Developer and .NET Full Stack Developer roles.</p>
        <ul className="contact-links">
          <li><Mail size={17} /><a href={'mailto:' + contact.email}>{contact.email}</a></li>
          <li><MapPin size={17} />{contact.location}</li>
          <li><Linkedin size={17} /><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></li>
          <li><Github size={17} /><a href={contact.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></li>
        </ul>
      </div>
      <form onSubmit={submit} noValidate className="contact-form">
        <div className="form-pair">{field('name', 'Name')}{field('email', 'Email', 'email')}</div>
        {field('subject', 'Subject')}{field('message', 'Message')}
        <button disabled={busy} className="action action-solid">{busy ? 'Sending…' : formEndpoint ? 'Send message' : 'Open email draft'} <ArrowUpRight size={16} /></button>
        {status && <p role="status" className="body-copy">{status}</p>}
      </form>
    </div>
  </Section>
}
