'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { domains, type DiagramNode, type Level } from '@/lib/content'
import { SectionHeading, ease } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const nodes: Record<DiagramNode, { x: number; y: number; label: string }> = {
  cloud: { x: 200, y: 44, label: 'Cloud' },
  python: { x: 64, y: 140, label: 'Python' },
  router: { x: 200, y: 140, label: 'Router' },
  ai: { x: 336, y: 140, label: 'AI' },
  switch: { x: 200, y: 236, label: 'Switch' },
  vlan10: { x: 80, y: 332, label: 'VLAN 10' },
  vlan20: { x: 200, y: 332, label: 'VLAN 20' },
  server: { x: 320, y: 332, label: 'Server' },
  vm: { x: 320, y: 420, label: 'VM' },
}

const links: { a: DiagramNode; b: DiagramNode; exploring?: boolean }[] = [
  { a: 'cloud', b: 'router', exploring: true },
  { a: 'router', b: 'switch' },
  { a: 'switch', b: 'vlan10' },
  { a: 'switch', b: 'vlan20' },
  { a: 'switch', b: 'server' },
  { a: 'server', b: 'vm' },
  { a: 'python', b: 'router' },
  { a: 'router', b: 'ai', exploring: true },
]

function Topology({ highlight }: { highlight: DiagramNode[] }) {
  const lit = new Set(highlight)
  return (
    <svg viewBox="0 0 400 470" className="w-full" role="img" aria-label="Network topology linking the domains: cloud, router, switch, VLANs, server, virtual machine, Python and AI">
      {links.map(({ a, b, exploring }) => {
        const on = lit.has(a) && lit.has(b)
        return (
          <motion.line
            key={a + b}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            stroke="currentColor"
            strokeWidth={on ? 1.5 : 1}
            strokeDasharray={exploring ? '4 6' : undefined}
            className={cn('transition-colors duration-500', on ? 'text-primary' : 'text-foreground/20')}
          />
        )
      })}
      {(Object.keys(nodes) as DiagramNode[]).map((key) => {
        const n = nodes[key]
        const on = lit.has(key)
        return (
          <g key={key} className="transition-colors duration-500">
            <circle
              cx={n.x}
              cy={n.y}
              r={on ? 9 : 6}
              className={cn('transition-all duration-500', on ? 'fill-primary' : 'fill-background stroke-foreground/40')}
              strokeWidth={1}
            />
            {on && <circle cx={n.x} cy={n.y} r={18} className="fill-none stroke-primary/40" strokeWidth={1} />}
            <text
              x={n.x}
              y={n.y + 32}
              textAnchor="middle"
              className={cn('text-[11px] uppercase tracking-[0.2em] transition-colors', on ? 'fill-foreground' : 'fill-muted-foreground')}
            >
              {n.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

const levelLabel: Record<Level, string> = { practice: 'In practice', exploring: 'Exploring' }
const filters: { id: 'all' | Level; label: string }[] = [
  { id: 'all', label: 'All domains' },
  { id: 'practice', label: 'In practice' },
  { id: 'exploring', label: 'Exploring' },
]

export function TechnicalFocus() {
  const [activeId, setActiveId] = useState(domains[0].id)
  const [filter, setFilter] = useState<'all' | Level>('all')
  const active = domains.find((d) => d.id === activeId) ?? domains[0]

  return (
    <section id="focus" aria-labelledby="focus-title" className="scroll-mt-16 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <SectionHeading
          id="focus-title"
          eyebrow="Engineering laboratory"
          aside="Nine domains I work in. Some I practise in labs and projects; others I am still exploring."
        >
          Where I <em className="italic text-primary">build</em> my foundations
        </SectionHeading>

        <div role="group" aria-label="Filter domains" className="mt-12 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); const first = domains.find((d) => f.id === 'all' || d.level === f.id); if (first) setActiveId(first.id) }}
              className={cn(
                'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors',
                filter === f.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-foreground/20 text-muted-foreground hover:border-foreground/50 hover:text-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="hidden md:col-span-5 md:block">
            <div className="sticky top-28 flex flex-col gap-6">
              <Topology highlight={active.nodes} />
              <div className="flex flex-col gap-2 border-t border-border pt-5">
                <p className="text-xs uppercase tracking-[0.25em] text-primary">{levelLabel[active.level]}</p>
                <p className="font-serif text-2xl">{active.title}</p>
                <p className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className="h-px w-6 bg-foreground/50" aria-hidden="true" /> Practised
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-6 border-t border-dashed border-foreground/50" aria-hidden="true" /> Exploring
                  </span>
                </p>
              </div>
            </div>
          </div>

          <ul className="flex flex-col md:col-span-7">
            {domains.filter((d) => filter === 'all' || d.level === filter).map((d, i) => {
              const isActive = d.id === activeId
              return (
                <motion.li
                  key={d.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-5% 0px' }}
                  transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease }}
                  
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(d.id)}
                    onFocus={() => setActiveId(d.id)}
                    onClick={() => setActiveId(d.id)}
                    className="group relative flex w-full flex-col gap-3 border-b border-border py-4 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -bottom-px left-0 h-px bg-primary transition-all duration-700',
                        isActive ? 'w-full' : 'w-0',
                      )}
                    />
                    <span className="flex items-baseline justify-between gap-4">
                      <span
                        className={cn(
                          'font-serif text-2xl transition-colors md:text-3xl',
                          isActive ? 'text-primary' : 'text-foreground',
                        )}
                      >
                        {d.title}
                      </span>
                      <span
                        className={cn(
                          'shrink-0 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.2em]',
                          d.level === 'practice'
                            ? 'border-primary/50 text-primary'
                            : 'border-dashed border-foreground/30 text-muted-foreground',
                        )}
                      >
                        {levelLabel[d.level]}
                      </span>
                    </span>
                    <span className="max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">{d.description}</span>
                  </button>
                </motion.li>
              )
            })}
          </ul>
        </div>

      </div>
    </section>
  )
}
