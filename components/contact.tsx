'use client'

import { useState } from 'react'

import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { sections, site } from '@/lib/content'
import { Eyebrow, ease } from '@/components/section-heading'

const channels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: 'Phone', value: site.phone, href: site.phoneHref, Icon: Phone },
]

const profiles = [
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'GitHub', href: site.github },
]

// Paste your Web3Forms access key between the quotes
const ACCESS_KEY = 'fae1c3ef-5251-4490-8a58-de35e5a12c68'

export function Contact() {
  const [status, setStatus] = useState('')
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-12 pt-24 md:px-10 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="flex flex-col gap-6"
        >
          <Eyebrow>Contact</Eyebrow>
          <h2 id="contact-title" className="max-w-4xl font-serif text-5xl font-medium leading-[1.05] md:text-7xl text-balance">
            Looking for a networking <em className="italic text-primary">intern</em>? Let&apos;s talk.
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-12">
          <div aria-hidden="true" className="relative hidden min-h-72 overflow-hidden rounded-t-full border border-[#527dad]/40 bg-gradient-to-b from-[#1d2634] via-[#2b4564] to-[#171d28] md:col-span-4 md:block">
            <span className="orbit absolute left-1/2 top-1/3 size-20 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#f5f7fa] to-[#527dad] shadow-[0_0_60px_#527dad]" />
            <span className="absolute inset-x-0 bottom-0 h-1/3 rounded-t-[100%] bg-[#090b10]/80" />
          </div>
          <form
            className="glass flex flex-col gap-3 rounded-2xl p-6 md:col-span-8"
            onSubmit={async (e) => {
              e.preventDefault()
              const form = e.currentTarget
              const data = new FormData(form)
              data.append('access_key', ACCESS_KEY)
              data.append('subject', 'New message from my portfolio')
              setStatus('Sending…')
              try {
                const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
                const json = await res.json()
                if (!json.success) throw new Error()
                form.reset()
                window.dispatchEvent(new Event('transmission'))
                setStatus('Message sent. Thank you!')
              } catch {
                setStatus(`Sending failed. Please email me at ${site.email}`)
              }
            }}
          >
            <label className="text-sm" htmlFor="c-name">Your name</label>
            <input id="c-name" name="name" required className="rounded-lg border border-input bg-background/60 px-4 py-3" />
            <label className="text-sm" htmlFor="c-email">Your email</label>
            <input id="c-email" name="email" type="email" required className="rounded-lg border border-input bg-background/60 px-4 py-3" />
            <label className="text-sm" htmlFor="c-msg">Your message</label>
            <textarea id="c-msg" name="message" required rows={4} className="rounded-lg border border-input bg-background/60 px-4 py-3" />
            <button type="submit" disabled={status === 'Sending…'} className="btn-glow w-fit rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60">Send message</button>
            <p role="status" className="text-sm text-muted-foreground">{status}</p>
          </form>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                className="group flex items-center justify-between gap-6 glass lift rounded-2xl p-6"
              >
                <span className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </span>
                  <span className="break-all font-serif text-2xl transition-colors group-hover:text-primary ">
                    {value}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          {profiles.map((p) => (
            <a
              key={p.label}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-foreground/25 px-5 py-2.5 text-sm transition-colors hover:border-primary hover:text-primary"
            >
              {p.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>

        <footer className="flex flex-col gap-6 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.institution}, {site.country}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="transition-colors hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </footer>
      </div>
    </section>
  )
}