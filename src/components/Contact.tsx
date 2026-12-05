'use client'

import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'

type Submission = 'idle' | 'sending' | 'sent' | 'error' | 'invalid'

export default function Contact() {
  const [status, setStatus] = useState<Submission>('idle')
  const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
  const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending' || !service || !template || !key) return

    const form = event.currentTarget
    const fields = new FormData(form)
    if (fields.get('website')) return

    const name = String(fields.get('name') ?? '').trim()
    const replyTo = String(fields.get('email') ?? '').trim()
    const subject = String(fields.get('subject') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()
    if (!name || !replyTo || !message) {
      setStatus('invalid')
      return
    }
    setStatus('sending')

    try {
      const result = await emailjs.send(service, template, {
        name,
        reply_to: replyTo,
        subject,
        message,
      }, key)

      if (result.status !== 200) {
        setStatus('error')
        return
      }

      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (!service || !template || !key) {
    return <p className="contact-form">The contact form is unavailable. You can reach me by email.</p>
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <fieldset disabled={status === 'sending'}>
        <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="form-row">
          <label>Full name<input name="name" autoComplete="name" maxLength={120} required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        </div>
        <label>Subject<input name="subject" maxLength={180} /></label>
        <label>Message<textarea name="message" rows={5} maxLength={5000} required /></label>
        <button type="submit" className="button primary">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </fieldset>
      <p role="status">{status === 'sent' && 'Your message was sent.'}</p>
      {status === 'invalid' && <p role="alert">Enter your name, email, and a message before sending.</p>}
      {status === 'error' && <p role="alert">Your message could not be sent. Try again or use the email link.</p>}
    </form>
  )
}
