'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '@/lib/projects'
import { cn } from '@/lib/utils'

export function ArchDiagram({ project }: { project: Project }) {
  const [selected, setSelected] = useState<string | null>(null)
  const byId = Object.fromEntries(project.nodes.map((n) => [n.id, n]))
  const path = project.flow
    .map((id, i) => `${i ? 'L' : 'M'}${byId[id].x} ${byId[id].y}`)
    .join(' ')
  const current = selected ? byId[selected] : null

  return (
    <div className="flex flex-col gap-4">
      <svg
        viewBox="0 0 600 300"
        role="group"
        aria-label={`Architecture diagram of ${project.title}`}
        className="w-full rounded-md border border-border bg-background"
      >
        {project.links.map(([a, b]) => (
          <motion.line
            key={a + b}
            x1={byId[a].x}
            y1={byId[a].y}
            x2={byId[b].x}
            y2={byId[b].y}
            stroke="currentColor"
            strokeWidth={1.2}
            className="text-foreground/30"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        ))}
        <circle r="4" className="fill-primary motion-reduce:hidden">
          <animateMotion dur="4s" repeatCount="indefinite" path={path} />
        </circle>
        {project.nodes.map((n) => (
          <g
            key={n.id}
            tabIndex={0}
            role="button"
            aria-pressed={selected === n.id}
            aria-label={n.label}
            onClick={() => setSelected(n.id)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelected(n.id)}
            className="cursor-pointer outline-none"
          >
            <rect
              x={n.x - 52}
              y={n.y - 18}
              width={104}
              height={36}
              rx={6}
              className={cn(
                'stroke-1 transition-colors',
                selected === n.id ? 'fill-primary stroke-primary' : 'fill-card stroke-foreground/40 hover:stroke-primary',
              )}
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              className={cn('text-[11px]', selected === n.id ? 'fill-primary-foreground' : 'fill-foreground')}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="min-h-12 text-sm leading-relaxed text-muted-foreground" aria-live="polite">
        {current ? <><span className="text-primary">{current.label}.</span> {current.info}</> : 'Select a component to see its role.'}
      </p>
      <p className="text-xs text-muted-foreground">{project.flowNote}</p>
      {!project.verified && (
        <p className="w-fit rounded-sm border border-dashed border-primary/60 px-2 py-1 text-xs uppercase tracking-[0.15em] text-primary">
          Indicative structure · to be confirmed
        </p>
      )}
    </div>
  )
}
