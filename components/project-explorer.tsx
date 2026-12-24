'use client'

import { useEffect, useState } from 'react'
import { projects, type Project } from '@/lib/projects'
import { SectionHeading } from '@/components/section-heading'
import { ArchDiagram } from '@/components/arch-diagram'
import { cn } from '@/lib/utils'

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

const views = ['Context', 'Architecture', 'Decisions', 'Results'] as const

function panel(view: (typeof views)[number], p: Project) {
  if (view === 'Context') return <><p>{p.problem}</p><List items={p.objectives} /><List items={p.requirements} /></>
  if (view === 'Architecture') return <><List items={p.tools} /><List items={p.nodes.map((n) => `${n.label}: ${n.info}`)} /></>
  if (view === 'Decisions') return <><p>{p.approach}</p><p>{p.challenges}</p></>
  return <p>{p.evidence}</p>
}

export function ProjectExplorer() {
  const [id, setId] = useState(projects[0].id)
  const [view, setView] = useState<(typeof views)[number]>('Context')
  const p = projects.find((x) => x.id === id) ?? projects[0]

  useEffect(() => {
    const onOpen = (e: Event) => setId((e as CustomEvent<string>).detail)
    window.addEventListener('open-project', onOpen)
    return () => window.removeEventListener('open-project', onOpen)
  }, [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          id="projects-title"
          eyebrow="Project architecture"
          aside="Select a project, then a component. Unknown details are marked rather than invented."
        >
          How my projects <em className="italic text-primary">connect</em>
        </SectionHeading>

        <div role="tablist" aria-label="Projects" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((x, i) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={cn('glass lift flex flex-col overflow-hidden rounded-2xl text-left', i === 0 && 'lg:row-span-2', x.id === id && '!border-[#e879c8]')}
            >
              <svg aria-hidden="true" viewBox="0 0 600 300" className={cn('w-full bg-gradient-to-br from-[#3b1d63] to-[#160F2D]', i === 0 ? 'min-h-32 flex-1' : 'h-28')}>
                {x.links.map(([a, b]) => {
                  const m = x.nodes.find((n) => n.id === a)!
                  const n = x.nodes.find((n) => n.id === b)!
                  return <line key={a + b} x1={m.x} y1={m.y} x2={n.x} y2={n.y} stroke="#c4a3ff" strokeOpacity=".5" strokeWidth="3" />
                })}
                {x.nodes.map((n) => <circle key={n.id} cx={n.x} cy={n.y} r="14" fill="#160F2D" stroke="#e879c8" strokeWidth="4" />)}
              </svg>
              <span className="flex flex-col gap-2 p-5">
                <span className="text-xs text-[#e879c8]">{x.status}</span>
                <span className="font-serif text-2xl">{x.title}</span>
                <span className="text-xs text-muted-foreground">{x.tools.slice(0, 3).join(', ')}</span>
              </span>
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-10 grid gap-10 md:grid-cols-12">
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
      </div>
    </section>
  )
}