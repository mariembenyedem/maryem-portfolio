'use client'

import { useState } from 'react'

type Node = { x: number; y: number; info: string }
type Topology = { nodes: Record<string, Node>; links: [string, string][] }

const topologies: Record<'demo' | 'tunisair', Topology> = {
  demo: {
    nodes: {
      PC: { x: 40, y: 130, info: 'Workstation · 192.168.10.10/24' },
      R1: { x: 150, y: 130, info: 'Edge router · default gateway' },
      R2: { x: 280, y: 50, info: 'Core router · primary path' },
      R3: { x: 250, y: 210, info: 'Backup router' },
      R4: { x: 360, y: 210, info: 'Backup router' },
      SRV: { x: 460, y: 130, info: 'Server · 10.0.0.20/24' },
    },
    links: [['PC', 'R1'], ['R1', 'R2'], ['R2', 'SRV'], ['R1', 'R3'], ['R3', 'R4'], ['R4', 'SRV']],
  },
  tunisair: {
    nodes: {
      PC: { x: 32, y: 130, info: 'PC0 · VLAN 10 · 192.168.10.10/24' },
      ADM: { x: 108, y: 130, info: 'Administration department switch' },
      DIST1: { x: 190, y: 60, info: 'Left distribution switch' },
      DIST2: { x: 190, y: 200, info: 'Right distribution switch' },
      CORE1: { x: 280, y: 60, info: 'Left core switch' },
      CORE2: { x: 280, y: 200, info: 'Right core switch' },
      R1: { x: 370, y: 130, info: 'Inter-VLAN routing (router-on-a-stick)' },
      SRV: { x: 465, y: 130, info: 'HTTP server · VLAN 70 · 192.168.70.10' },
    },
    links: [['PC', 'ADM'], ['ADM', 'DIST1'], ['ADM', 'DIST2'], ['DIST1', 'DIST2'], ['DIST1', 'CORE1'], ['DIST2', 'CORE2'], ['CORE1', 'CORE2'], ['CORE1', 'R1'], ['CORE2', 'R1'], ['R1', 'SRV']],
  },
}
const key = (a: string, b: string) => `${a}–${b}`

// Breadth-first search: the path with the fewest hops over the links that are up
function route(links: Topology['links'], down: string[]): string[] {
  const queue = [['PC']]
  const seen = new Set(['PC'])
  while (queue.length) {
    const path = queue.shift()!
    const last = path[path.length - 1]
    if (last === 'SRV') return path
    for (const [a, b] of links) {
      if (down.includes(key(a, b))) continue
      const next = a === last ? b : b === last ? a : null
      if (next && !seen.has(next)) {
        seen.add(next)
        queue.push([...path, next])
      }
    }
  }
  return []
}

export function NetworkLab() {
  const [down, setDown] = useState<string[]>([])
  const [selected, setSelected] = useState('PC')
  const [name, setName] = useState<keyof typeof topologies>('demo')
  const { nodes, links } = topologies[name]
  const path = route(links, down)
  const d = path.map((id, i) => `${i ? 'L' : 'M'}${nodes[id].x} ${nodes[id].y}`).join(' ')
  const used = (a: string, b: string) => path.some((id, i) => (id === a && path[i + 1] === b) || (id === b && path[i + 1] === a))
  const toggle = (k: string) => setDown((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]))

  return (
    <div className="glass rounded-2xl p-4 font-mono text-xs">
      <div className="flex justify-between gap-3">
        <span className="text-primary">network-lab · simulation</span>
        <span role="status" className={path.length ? 'text-emerald-300' : 'text-rose-300'}>{path.length ? `● reachable · ${path.length - 1} hops` : '● unreachable'}</span>
      </div>
      <div className="mt-3 flex gap-2">
        {(['demo', 'tunisair'] as const).map((t) => (
          <button key={t} type="button" aria-pressed={t === name} onClick={() => { setName(t); setDown([]); setSelected('PC') }} className="rounded-full border border-primary/30 px-3 py-1 aria-pressed:bg-primary aria-pressed:text-primary-foreground">
            {t === 'demo' ? 'Demo' : 'Tunisair campus'}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 500 260" className="my-2 w-full" role="group" aria-label="Network topology">
        {links.map(([a, b]) => {
          const off = down.includes(key(a, b))
          const p = { x1: nodes[a].x, y1: nodes[a].y, x2: nodes[b].x, y2: nodes[b].y }
          return (
            <g key={key(a, b)} onClick={() => toggle(key(a, b))} className="cursor-pointer">
              <line {...p} stroke="transparent" strokeWidth="22" />
              <line {...p} stroke={off ? '#fb7185' : used(a, b) ? '#527dad' : '#46576e'} strokeWidth={used(a, b) ? 3 : 2} strokeDasharray={off ? '6 8' : undefined} />
            </g>
          )
        })}
        {path.length > 0 && (
          <circle key={d} r="6" fill="#f5f7fa">
            <animateMotion dur="2.4s" repeatCount="indefinite" path={d} />
          </circle>
        )}
        {Object.keys(nodes).map((id) => (
          <g key={id} tabIndex={0} role="button" aria-label={`${id}: ${nodes[id].info}`} onClick={() => setSelected(id)} onFocus={() => setSelected(id)} className="cursor-pointer">
            <rect x={nodes[id].x - 26} y={nodes[id].y - 18} width="52" height="36" rx="8" fill="#171d28" stroke={id === selected ? '#527dad' : '#8bbbea'} strokeWidth="2" />
            <text x={nodes[id].x} y={nodes[id].y + 5} textAnchor="middle" fill="#f5f7fa" fontSize="12">{id}</text>
          </g>
        ))}
      </svg>
      <p className="text-foreground/80">$ {selected}: {nodes[selected].info}</p>
      <p className="text-muted-foreground">$ traceroute: {path.length ? path.join(' → ') : 'no route to host'}</p>
      <div className="mt-3 flex flex-wrap gap-2" aria-label="Cut or restore a link">
        {links.map(([a, b]) => (
          <button key={key(a, b)} type="button" aria-pressed={down.includes(key(a, b))} onClick={() => toggle(key(a, b))} className="rounded border border-primary/30 px-2 py-1 aria-pressed:border-rose-400 aria-pressed:text-rose-300">{key(a, b)}</button>
        ))}
      </div>
      <p className="mt-2 text-muted-foreground">Cut a link and watch the traffic reroute.</p>
      <p className="mt-1 text-muted-foreground">Simplified model: shortest path, without STP or EtherChannel behaviour.</p>
    </div>
  )
}
