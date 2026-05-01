'use client'

import { useState } from 'react'
import styles from './contact.module.css'

const contactLinks = [
  {
    label: 'michaelokoronkwo59@gmail.com',
    href: 'mailto:michaelokoronkwo59@gmail.com',
  },
  {
    label: 'github.com/Michael59-hub',
    href: 'https://github.com/Michael59-hub',
  },
  {
    label: 'LinkedIn — Michael Okoronkwo',
    href: 'https://linkedin.com/in/michael-okoronkwo-520969202',
  },
  {
    label: '+234 703 017 1460',
    href: 'tel:+2347030171460',
  },
]

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    setStatus('loading')

    /**
     * To wire up EmailJS:
     * 1. npm install @emailjs/browser
     * 2. Sign up at emailjs.com and get your Service ID, Template ID, Public Key
     * 3. Replace the placeholders below
     * 4. Uncomment the import and the emailjs.send() call
     *
     * import emailjs from '@emailjs/browser'
     *
     * await emailjs.send(
     *   'YOUR_SERVICE_ID',
     *   'YOUR_TEMPLATE_ID',
     *   { from_name: form.name, from_email: form.email, message: form.message },
     *   'YOUR_PUBLIC_KEY'
     * )
     */

    // Simulated delay — remove once EmailJS is wired up
    await new Promise((r) => setTimeout(r, 1200))

    setStatus('success')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.label}>Contact</p>
        <h1 className={styles.title}>
          Let&apos;s build<br /><em>something.</em>
        </h1>
      </div>

      <div className={styles.grid}>
        <div className={styles.info}>
          <p className={styles.infoText}>
            Whether you need a pharmacy management system, a custom API, a web app,
            or just want to explore what&apos;s possible — I&apos;d love to hear what you&apos;re working on.
          </p>
          <p className={styles.infoText}>
            I&apos;m open to freelance projects, contract work, and full-time remote roles.
          </p>

          <div className={styles.links}>
            {contactLinks.map(({ label, href }) => (
              <a key={href} href={href} className={styles.contactLink} target="_blank" rel="noopener noreferrer">
                <span className={styles.dot} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.formWrap}>
          <div className={styles.formField}>
            <label className={styles.fieldLabel}>Your name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={styles.input}
            />
          </div>

          <div className={styles.formField}>
            <label className={styles.fieldLabel}>Email address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={styles.input}
            />
          </div>

          <div className={styles.formField}>
            <label className={styles.fieldLabel}>Tell me about your project</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="I need a pharmacy management system that handles..."
              className={styles.textarea}
            />
          </div>

          <button
            onClick={handleSubmit}
            className={styles.submitBtn}
            disabled={status === 'loading' || status === 'success'}
          >
            {status === 'loading'
              ? 'Sending...'
              : status === 'success'
              ? 'Message sent!'
              : 'Send message'}
          </button>

          {status === 'error' && (
            <p className={styles.errorMsg}>
              Something went wrong. Please email me directly.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
