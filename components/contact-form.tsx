'use client'

import { useState } from 'react'
import { ArrowRight, Check, ExternalLink } from 'lucide-react'

const WHATSAPP_NUMBER = '918838610860'

export function ContactForm() {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const phone = String(form.get('phone') || '').trim()
    const service = String(form.get('service') || '').trim()
    const message = String(form.get('message') || '').trim()

    const lines = [
      "Hello Saniya's Design, I would like to send an enquiry:",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      ...(message ? [`Message: ${message}`] : []),
    ]
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`

    setWhatsappUrl(url)
    const opened = window.open(url, '_blank', 'noopener,noreferrer')
    if (!opened) {
      window.location.assign(url)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your Name *
        <input name="name" autoComplete="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Your Phone *
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          pattern="[+0-9() -]{8,18}"
          title="Enter a valid phone number"
        />
      </label>
      <label>
        Service Interest
        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Select a service
          </option>
          <option>Custom tailoring</option>
          <option>Embroidery &amp; Aari work</option>
          <option>Bridal wear</option>
          <option>Alterations</option>
          <option>Fashion designing</option>
        </select>
      </label>
      <label>
        Your Message
        <textarea
          name="message"
          rows={4}
          maxLength={600}
          placeholder="Tell us a little about what you have in mind…"
        />
      </label>
      <button className="button button-dark" type="submit">
        {whatsappUrl ? 'Send Again in WhatsApp' : 'Send Enquiry via WhatsApp'}{' '}
        {whatsappUrl ? <Check size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
      </button>
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-pink"
        >
          Open WhatsApp Chat <ExternalLink size={14} aria-hidden="true" />
        </a>
      )}
      <p className="form-note" aria-live="polite">
        {whatsappUrl
          ? 'Your enquiry is ready in WhatsApp (+91 88386 10860). Tap Send there to reach us.'
          : 'Submitting opens your enquiry directly in WhatsApp (+91 88386 10860).'}
      </p>
    </form>
  )
}
