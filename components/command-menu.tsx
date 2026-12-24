'use client'

import { useEffect, useRef } from 'react'
import { sections } from '@/lib/content'
import { projects } from '@/lib/projects'

function openProject(id: string) {
  window.dispatchEvent(new CustomEvent('open-project', { detail: id }))
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
}

export function CommandMenu() {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault()
        if (ref.current?.open) ref.current.close()
        else ref.current?.showModal()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (run: () => void) => {
    ref.current?.close()
    run()
  }
  const item = 'rounded-md px-3 py-2 text-left text-sm hover:bg-primary hover:text-primary-foreground'

  return (
    <>
      <button onClick={() => ref.current?.showModal()} className="fixed bottom-4 left-4 z-40 rounded-full border border-border bg-card px-4 py-2 text-sm">
        Jump to (Ctrl J)
      </button>
      <dialog ref={ref} aria-label="Jump to" className="m-auto max-h-[80vh] w-[min(90vw,28rem)] rounded-xl border border-border bg-card p-3 text-foreground backdrop:bg-black/60">
        <div className="flex flex-col">
          {sections.map((s) => (
            <button key={s.id} className={item} onClick={() => go(() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }))}>
              {s.label}
            </button>
          ))}
          <hr className="my-2 border-border" />
          {projects.map((p) => (
            <button key={p.id} className={item} onClick={() => go(() => openProject(p.id))}>
              {p.title}
            </button>
          ))}
        </div>
      </dialog>
    </>
  )
}