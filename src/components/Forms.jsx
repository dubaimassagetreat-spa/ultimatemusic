import { useState } from 'react'
import { CONTACT } from '../site.js'

const CHOOSE = '—Please choose an option—'
const INTENTS = ['AV Production for an Event', 'AV Rental / Dry Hire', 'Event Management', 'AV Consulting / Permanent Installation', 'Partnership / Collaboration', 'Other']
const EVENT_INTENTS = INTENTS.slice(0, 3)

function Field({ label, required, children }) {
  return (
    <label className="field">
      <span>{label}{required && ' *'}</span>
      {children}
    </label>
  )
}

function Select({ name, options, value, onChange, required, placeholder = true }) {
  return (
    <select name={name} value={value} onChange={onChange} required={required}>
      {placeholder && <option value="">{CHOOSE}</option>}
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  )
}

// Builds a readable message from the filled fields and opens it in WhatsApp
// (the static site has no server to receive form posts).
function toMessage(title, rows) {
  return [title, ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n')
}

export function BriefForm() {
  const [f, setF] = useState({ city: 'Dubai' })
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const intent = f.intent || ''

  const submit = (e) => {
    e.preventDefault()
    const text = toMessage('New project brief — ultimatemusic.ae', [
      ['Full Name', f.name], ['Company / Organization', f.company], ['Email', f.email], ['Phone / WhatsApp', f.phone],
      ['City', f.city], ['Intent', f.intent], ['Event Type', f.eventType], ['Estimated Event Date', f.eventDate],
      ['Venue', f.venue], ['Type of Venue', f.venueType], ['New Installation or Upgrade?', f.scope],
      ['Estimated Timeline', f.timeline], ['Type of Partnership', f.partnership], ['Project Message', f.message],
    ])
    window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <form className="form" onSubmit={submit} id="brief">
      <div className="form-grid">
        <Field label="Full Name" required><input name="name" placeholder="Full name" required onChange={set} /></Field>
        <Field label="Company / Organization" required><input name="company" placeholder="Company / Organization" required onChange={set} /></Field>
        <Field label="Email" required><input type="email" name="email" placeholder="Email" required onChange={set} /></Field>
        <Field label="Phone / WhatsApp" required><input type="tel" name="phone" placeholder="Phone / WhatsApp" required onChange={set} /></Field>
        <Field label="City"><Select name="city" options={['Dubai', 'Abu Dhabi', 'Other']} value={f.city} onChange={set} placeholder={false} /></Field>
      </div>

      <h4>What Are You Looking For?</h4>
      <Field label="Intent Qualification" required><Select name="intent" options={INTENTS} value={intent} onChange={set} required /></Field>

      {EVENT_INTENTS.includes(intent) && (
        <fieldset>
          <h4>Project Details (Event / Production / Rental)</h4>
          <div className="form-grid">
            <Field label="Event Type"><Select name="eventType" options={['Real Estate', 'Corporate', 'Private', 'Concert', 'Brand', 'Other']} value={f.eventType || ''} onChange={set} /></Field>
            <Field label="Estimated Event Date"><input type="date" name="eventDate" onChange={set} /></Field>
            <Field label="Venue (if known)"><input name="venue" placeholder="Venue name / location" onChange={set} /></Field>
          </div>
        </fieldset>
      )}
      {intent === 'AV Consulting / Permanent Installation' && (
        <fieldset>
          <h4>Project Details (Consulting / Installation)</h4>
          <div className="form-grid">
            <Field label="Type of Venue"><Select name="venueType" options={['Hotel', 'Club', 'Theatre', 'Corporate', 'Other']} value={f.venueType || ''} onChange={set} /></Field>
            <Field label="New Installation or Upgrade?"><Select name="scope" options={['New installation', 'Upgrade', 'Not sure yet']} value={f.scope || ''} onChange={set} /></Field>
            <Field label="Estimated Timeline"><input name="timeline" placeholder="e.g. 2–4 weeks / Q2 / ASAP" onChange={set} /></Field>
          </div>
        </fieldset>
      )}
      {intent === 'Partnership / Collaboration' && (
        <fieldset>
          <h4>Project Details (Partnership)</h4>
          <Field label="Type of Partnership"><Select name="partnership" options={['Agency', 'Venue', 'Brand', 'Other']} value={f.partnership || ''} onChange={set} /></Field>
        </fieldset>
      )}

      <Field label="Project Message">
        <textarea name="message" rows="5" placeholder="Event size, audience, technical needs, timeline — anything useful for our team." onChange={set} />
      </Field>
      <button className="btn" type="submit">Send</button>
    </form>
  )
}

export function FeedbackForm() {
  const [f, setF] = useState({})
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = toMessage('', [['Name', [f.first, f.last].filter(Boolean).join(' ')], ['Email', f.email], ['Message', f.message]]).trim()
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(f.subject || 'Complaints & Suggestions')}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className="form" onSubmit={submit}>
      <div className="form-grid">
        <Field label="First Name"><input name="first" placeholder="First Name" onChange={set} /></Field>
        <Field label="Last Name"><input name="last" placeholder="Last Name" onChange={set} /></Field>
        <Field label="Email" required><input type="email" name="email" placeholder="Email Address" required onChange={set} /></Field>
        <Field label="Subject"><input name="subject" placeholder="Subject" onChange={set} /></Field>
      </div>
      <Field label="Your Message" required><textarea name="message" rows="5" placeholder="Your Message" required onChange={set} /></Field>
      <button className="btn" type="submit">Submit Form</button>
    </form>
  )
}
