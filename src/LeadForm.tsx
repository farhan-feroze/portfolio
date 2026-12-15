import { useState, type FormEvent, type ReactNode } from 'react'
import { contact, needs } from './content'
import './lead.css'

type Props = {
  header?: ReactNode
  sentTitle: string
  onSent?: () => void
  /** Shown under the confirmation, such as a button to leave. */
  done?: ReactNode
}

/** The note form. It posts to Web3Forms, which emails it on. */
export function LeadForm({ header, sentTitle, onSent, done }: Props) {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<{ text: string; field?: 'email' | 'message' } | null>(null)
  const [replyTo, setReplyTo] = useState('')
  /** The note was passed to the visitor's own email app, so we cannot know it was sent. */
  const [handedOff, setHandedOff] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const email = value('email')
    const message = value('message')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError({ text: 'Add your email so I can reply.', field: 'email' })
    if (!message) return setError({ text: 'Write a line or two about what you need.', field: 'message' })
    // Only a bot fills the hidden box. Drop it without saying so.
    if (data.get('botcheck')) return setReplyTo(email)
    setError(null)
    const need = value('need')
    const subject = `Portfolio note: ${need || 'new message'}`
    if (!contact.formKey) {
      const body = `${message}\n\n${value('name')}\n${email}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setHandedOff(true)
    }

    setSending(true)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contact.formKey,
          subject,
          name: value('name') || 'Not given',
          email,
          need: need || 'Not chosen',
          message,
        }),
        signal: AbortSignal.timeout(15000),
      })
      const result: { success?: boolean } = await response.json()
      if (!response.ok || !result.success) throw new Error('not sent')
      setReplyTo(email)
      onSent?.()
    } catch {
      setError({ text: "That didn't send. Your note is still here. Try again, or use a link below." })
    } finally {
      setSending(false)
    }
  }

  if (replyTo) {
    return (
      <div className="lead-sent" role="status">
        <div className="lead-stamp">RECEIVED</div>
        <h2>{sentTitle}</h2>
        <p>
          I'll reply to <span className="lead-reply">{replyTo}</span>.
        </p>
        {done}
      </div>
    )
  }

  return (
    <>
      {header}
      <form className="lead" onSubmit={submit} noValidate>
        <fieldset>
          <legend>What do you need?</legend>
          <div className="lead-needs">
            {needs.map((need) => (
              <label key={need}>
                <input type="radio" name="need" value={need} />
                <span>{need}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="lead-pair">
          <label>
            <span className="lead-label">Your name</span>
            <input name="name" autoComplete="name" placeholder="Sam" />
          </label>
          <label>
            <span className="lead-label">Email</span>
            <input name="email" type="email" autoComplete="email" placeholder="sam@example.com" required aria-invalid={error?.field === 'email'} />
          </label>
        </div>
        <label>
          <span className="lead-label">Message</span>
          <textarea name="message" placeholder="What are you building, and when do you need it?" required aria-invalid={error?.field === 'message'} />
        </label>
        <input type="checkbox" name="botcheck" className="lead-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {error && (
          <p className="lead-error" role="alert">
            {error.text}
          </p>
        )}
        {handedOff && (
          <p className="lead-note" role="status">
            Your email app should open with the note ready to send. Nothing happened? Write to{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        )}
        <button className="lead-send" disabled={sending}>
          {sending ? 'Sending...' : error && !error.field ? 'Try again' : 'Send it upstairs'}
        </button>
      </form>
    </>
  )
}
