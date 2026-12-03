"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, Check } from "lucide-react"

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const nextErrors: Record<string, string> = {}
    if (!String(values.get("name") ?? "").trim()) nextErrors.name = "Please enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.get("email") ?? ""))) nextErrors.email = "Enter a valid email address."
    if (String(values.get("message") ?? "").trim().length < 10) nextErrors.message = "Please add at least 10 characters."
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setSent(true)
    form.reset()
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner section-wrap">
        <div className="contact-copy">
          <p className="eyebrow">Have something in mind?</p>
          <h2 id="contact-title">Let&apos;s make<br /><span>it matter</span></h2>
          <p>Tell us a little about what you&apos;re working on. We&apos;ll be in touch soon.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" placeholder="Jane Smith" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
          <label htmlFor="message">A little about the project</label>
          <textarea id="message" name="message" rows={4} placeholder="What are you hoping to make?" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
          {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
          <button className="button button-primary form-submit" type="submit">Send your note <ArrowUpRight aria-hidden="true" size={17} /></button>
          {sent && <p className="form-success" role="status"><Check aria-hidden="true" size={16} /> Thanks for reaching out. Your note is ready; this demo doesn&apos;t send email.</p>}
          <p className="form-note">This demo form validates your message locally; it doesn&apos;t send email.</p>
        </form>
      </div>
    </section>
  )
}
