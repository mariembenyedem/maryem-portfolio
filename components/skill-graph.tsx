'use client'

import { useState } from 'react'
import { projects } from '@/lib/projects'

const domains = [
  { id: 'Networking', x: 130, y: 60, links: ['Infrastructure', 'Cloud'], projects: ['tunisair-ccna', 'tunisair-tcpip', 'netmind'] },
  { id: 'Infrastructure', x: 470, y: 60, links: ['Cloud'], projects: ['tunisair-tcpip', 'netops-testlab'] },
  { id: 'Cloud', x: 470, y: 240, links: ['AI'], projects: ['cloudops-intelligence'] },
  { id: 'AI', x: 130, y: 240, links: ['Networking'], projects: ['industrial-ai-digital-twin'] },
]

export function openProject(id: string) {
  window.dispatchEvent(new CustomEvent('open-project', { detail: id }))
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
}

export function SkillGraph() {
  const [active, setActive] = useState(domains[0])
  return (
    <section aria-label="Engineering graph" className="mx-auto max-w-3xl px-6 py-20">
      <h2 className="font-serif text-3xl">How the domains relate</h2>
      <svg viewBox="0 0 600 300" className="mt-6 w-full">
        {domains.flatMap((d) => d.links.map((to) => {
          const t = domains.find((x) => x.id === to)!
          const on = active.id === d.id || active.id === to
          return <line key={d.id + to} x1={d.x} y1={d.y} x2={t.x} y2={t.y} stroke="currentColor" className={on ? 'text-primary' : 'text-foreground/20'} />
        }))}
        {domains.map((d) => (
          <g key={d.id} role="button" tabIndex={0} aria-pressed={active.id === d.id} onClick={() => setActive(d)} onKeyDown={(e) => e.key === 'Enter' && setActive(d)} className="cursor-pointer">
            <rect x={d.x - 70} y={d.y - 22} width="140" height="44" rx="22" className={active.id === d.id ? 'fill-primary' : 'fill-card stroke-primary'} />
            <text x={d.x} y={d.y + 5} textAnchor="middle" className={active.id === d.id ? 'fill-primary-foreground text-sm' : 'fill-foreground text-sm'}>{d.id}</text>
          </g>
        ))}
      </svg>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {projects.filter((p) => active.projects.includes(p.id)).map((p) => (
          <button key={p.id} onClick={() => openProject(p.id)} className="rounded-full border border-border px-4 py-2 text-sm hover:border-primary">{p.title}</button>
        ))}
      </div>
    </section>
  )
}
