'use client'

import { useEffect, useRef, useState } from 'react'
import { hero, sections, site } from '@/lib/content'
import { projects } from '@/lib/projects'

const help = 'Commands: whoami, projects, contact, goto <section>, clear, exit'

export function Terminal() {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<string[]>([help])
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { if (open) input.current?.focus() }, [open])

  function run(raw: string) {
    const [cmd, arg] = raw.trim().toLowerCase().split(/\s+/)
    if (cmd === 'clear') return setLines([])
    if (cmd === 'exit') return setOpen(false)
    let out = `Unknown command. ${help}`
    if (cmd === 'help') out = help
    if (cmd === 'whoami') out = `${site.name} · ${site.institution}\n${hero.description}`
    if (cmd === 'projects') out = projects.map((p) => `- ${p.title} [${p.status}]`).join('\n')
    if (cmd === 'contact') out = `${site.email}\n${site.linkedin}\n${site.github}`
    if (cmd === 'goto') {
      const s = sections.find((x) => x.id === arg || x.short.toLowerCase() === arg)
      if (s) {
        document.getElementById(s.id)?.scrollIntoView()
        setOpen(false)
      }
      out = s ? `Opening ${s.label}` : `Sections: ${sections.map((x) => x.short.toLowerCase()).join(', ')}`
    }
    setLines((v) => [...v, `> ${raw}`, out])
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="glass fixed bottom-4 right-4 z-50 rounded-full px-4 py-3 font-mono text-xs">&gt;_ Terminal (Ctrl+K)</button>
      {open && (
        <div role="dialog" aria-label="Portfolio terminal" className="glass fixed bottom-20 right-4 z-50 w-[min(30rem,calc(100vw-2rem))] rounded-2xl p-4 font-mono text-xs">
          <div className="max-h-64 overflow-y-auto whitespace-pre-wrap break-words" aria-live="polite">
            {lines.map((l, i) => <p key={i} className="mb-1">{l}</p>)}
          </div>
          <form
            className="mt-2 flex gap-2 border-t border-border pt-3"
            onSubmit={(e) => {
              e.preventDefault()
              const el = input.current!
              if (el.value.trim()) run(el.value)
              el.value = ''
            }}
          >
            <span aria-hidden="true" className="text-primary">$</span>
            <input ref={input} aria-label="Command" autoComplete="off" spellCheck={false} className="w-full bg-transparent outline-none" placeholder="type help" />
          </form>
        </div>
      )}
    </>
  )
}
