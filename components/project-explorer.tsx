'use client'

import { useState } from 'react'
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

function details(p: Project): [string, React.ReactNode][] {
  return [
    ['Problem statement', p.problem],
    ['Objectives', <List key="o" items={p.objectives} />],
    ['Technical requirements', <List key="r" items={p.requirements} />],
    ['Technologies and tools', <List key="t" items={p.tools} />],
    ['Components and relationships', <List key="c" items={p.links.map(([a, b]) => `${p.nodes.find((n) => n.id === a)?.label} ↔ ${p.nodes.find((n) => n.id === b)?.label}`)} />],
    ['Implementation approach', p.approach],
    ['Challenges and technical decisions', p.challenges],
    ['Screenshots and documentation', `${p.evidence} Folder: public/images/projects/${p.id}/`],
  ]
}

export function ProjectExplorer() {
  const [id, setId] = useState(projects[0].id)
  const p = projects.find((x) => x.id === id) ?? projects[0]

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
            <div className="mt-2 flex flex-col">
              {details(p).map(([title, body]) => (
                <details key={title} className="group border-t border-border py-3 last:border-b">
                  <summary className="cursor-pointer text-sm uppercase tracking-[0.15em] text-foreground/80">{title}</summary>
                  <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</div>
                </details>
              ))}
            </div>
          </div>
          <div className="md:col-span-7">
            <ArchDiagram key={p.id} project={p} />
          </div>
        </div>
      </div>
    </section>
  )
}
