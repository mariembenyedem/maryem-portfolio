'use client'

import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '@/lib/projects'
import { SectionHeading } from '@/components/section-heading'
import { ArchDiagram } from '@/components/arch-diagram'
import { cn } from '@/lib/utils'

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

const views = ['Context', 'Architecture', 'Decisions', 'Results'] as const

function panel(view: (typeof views)[number], p: Project) {
  if (view === 'Context') return <><p>{p.problem}</p><List items={p.objectives} /><List items={p.requirements} /></>
  if (view === 'Architecture') return <><List items={p.tools} /><List items={p.nodes.map((n) => <><span>{n.label}</span>: <span>{n.info}</span></>)} /></>
  if (view === 'Decisions') return <><p>{p.approach}</p><p>{p.challenges}</p></>
  return <p>{p.evidence}</p>
}

export function ProjectExplorer() {
  const [id, setId] = useState(projects[0].id)
  const [view, setView] = useState<(typeof views)[number]>('Context')
  const dialog = useRef<HTMLDialogElement>(null)
  const show = (next: string) => { setId(next); setView('Context'); dialog.current?.showModal() }
  const p = projects.find((x) => x.id === id) ?? projects[0]

  useEffect(() => {
    const onOpen = (e: Event) => show((e as CustomEvent<string>).detail)
    window.addEventListener('open-project', onOpen)
    return () => window.removeEventListener('open-project', onOpen)
  }, [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <SectionHeading
          id="projects-title"
          eyebrow="Project architecture"
          aside="Select a project, then a component. Unknown details are marked rather than invented."
        >
          How my projects <em className="italic text-primary">connect</em>
        </SectionHeading>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((x) => (
            <button key={x.id} type="button" aria-haspopup="dialog" onClick={() => show(x.id)} className="glass lift flex flex-col overflow-hidden rounded-2xl text-left">
              <svg aria-hidden="true" viewBox="0 0 600 300" className="h-32 w-full bg-gradient-to-br from-[#22344d] to-[#171d28]">
                {x.links.map(([a, b]) => {
                  const m = x.nodes.find((n) => n.id === a)!
                  const n = x.nodes.find((n) => n.id === b)!
                  return <line key={a + b} x1={m.x} y1={m.y} x2={n.x} y2={n.y} stroke="#8bbbea" strokeOpacity=".5" strokeWidth="3" />
                })}
                {x.nodes.map((n) => <circle key={n.id} cx={n.x} cy={n.y} r="14" fill="#171d28" stroke="#527dad" strokeWidth="4" />)}
              </svg>
              <span className="flex flex-1 flex-col gap-2 p-5">
                <span className="text-xs text-primary">{x.status}</span>
                <span className="font-serif text-xl">{x.title}</span>
                <span className="text-xs text-muted-foreground">{x.tools.slice(0, 3).join(', ')}</span>
                <span className="mt-auto pt-3 text-sm font-semibold text-primary">View project →</span>
              </span>
            </button>
          ))}
        </div>

        <dialog ref={dialog} aria-label={p.title} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto max-h-[88svh] w-[min(68rem,94vw)] overflow-y-auto rounded-2xl border border-border bg-background p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm">
        <div className="sticky top-0 z-10 flex justify-end bg-background p-3">
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-border px-4 py-2 text-sm">Close ✕</button>
        </div>
        <div className="grid gap-8 px-6 pb-8 md:grid-cols-12">
          <div className="flex flex-col gap-5 md:col-span-5">
            <span className="w-fit rounded-full border border-primary/50 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-primary">{p.status}</span>
            <h3 className="font-serif text-3xl md:text-4xl text-balance">{p.title}</h3>
            <p className="leading-relaxed text-muted-foreground text-pretty">{p.overview}</p>
            {p.apps && (
              <div className="flex flex-wrap gap-3">
                {p.apps.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">{l.label}</a>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2" aria-label="Investigation views">
              {views.map((v) => (
                <button key={v} aria-pressed={v === view} onClick={() => setView(v)} className={cn('rounded-full border border-border px-4 py-1.5 text-sm', v === view && 'border-primary text-primary')}>{v}</button>
              ))}
            </div>
            <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">{panel(view, p)}</div>
          </div>
          <div className="md:col-span-7">
            <ArchDiagram key={p.id} project={p} />
          </div>
        </div>
        </dialog>
      </div>
    </section>
  )
}