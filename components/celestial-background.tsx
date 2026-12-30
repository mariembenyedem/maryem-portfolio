'use client'

// THE INTELLIGENT FIELD: a curved mesh, particles that orbit its wells, and signals
// that send waves through it. The export name is kept so existing imports still work.
import { useEffect, useRef } from 'react'
import './celestial.css'

const mood: Record<string, number> = { home: 1, about: 0.6, focus: 0.75, projects: 0.4, internships: 0.5, experience: 0.5, beyond: 0.7, contact: 0.3 }
const COLS = 40
const ROWS = 20
// signal nodes: across (0..1), depth (0 near .. 1 far), height above the surface
const nodes = [[0.62, 0.55, 0.12], [0.73, 0.35, 0.2], [0.8, 0.68, 0.16], [0.68, 0.8, 0.3], [0.88, 0.48, 0.34], [0.57, 0.28, 0.08], [0.78, 0.9, 0.42]]
const edges = [[0, 1], [0, 2], [2, 3], [1, 4], [4, 2], [5, 0], [3, 6], [6, 4]]

export function CelestialBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = ref.current
    const c = el?.getContext('2d')
    if (!el || !c) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: 0, y: 0 }
    const eased = { x: 0, y: 0 }
    const glow = nodes.map(() => 0)
    let ripples: { u: number; v: number; born: number }[] = []
    let signals: { a: number; b: number; born: number }[] = []
    let nextSignal = 3.8
    let w = 0
    let h = 0
    let frame = 0
    let last = 0
    let start = -1
    let level = 1
    let section = 'home'

    const spawn = () => ({ u: Math.pow(Math.random(), 0.6), v: Math.random(), lift: Math.pow(Math.random(), 2) * 0.55 + 0.02, trail: [] as number[][] })
    let particles: ReturnType<typeof spawn>[] = []

    const wells = (t: number) => [
      { u: 0.74 + Math.sin(t * 0.071) * 0.07, v: 0.45 + Math.cos(t * 0.053) * 0.18, depth: 0.2 },
      { u: 0.3 + Math.cos(t * 0.043) * 0.1, v: 0.7 + Math.sin(t * 0.061) * 0.15, depth: -0.09 },
    ]
    const height = (u: number, v: number, t: number) => {
      let y = 0.045 * Math.sin(u * 8 + t * 0.29 + v * 3) + 0.035 * Math.sin(v * 10 - t * 0.21 + u * 2.5)
      for (const g of wells(t)) y -= g.depth * Math.exp(-((u - g.u) ** 2 * 3 + (v - g.v) ** 2) / 0.05)
      for (const r of ripples) {
        const age = t - r.born
        const d = Math.hypot((u - r.u) * 1.7, v - r.v) - age * 0.22
        y += 0.05 * Math.sin(d * 38) * Math.exp(-(d * d) / 0.006) * Math.max(0, 1 - age / 4)
      }
      return y
    }
    // perspective projection: returns screen x, y and distance
    const project = (u: number, v: number, y: number) => {
      const d = 1 + v * 2.4
      return [w * 0.54 + ((u - 0.5) * w * 2.5 - eased.x * 50) / d, h * 0.34 + (h * (0.8 - y * 1.5) - eased.y * 30) / d, d]
    }
    const ramp = (age: number, from: number, length: number) => Math.min(1, Math.max(0, (age - from) / length))

    const paint = (t: number, dt: number) => {
      if (start < 0) start = t
      const age = still ? 60 : t - start
      level = still ? (mood[section] ?? 0.5) : level + ((mood[section] ?? 0.5) - level) * 0.04
      eased.x += (mouse.x - eased.x) * 0.04
      eased.y += (mouse.y - eased.y) * 0.04
      const light = document.documentElement.classList.contains('light')
      const blue = light ? '47,93,140' : '139,187,234'
      const silver = light ? '20,44,74' : '200,213,229'
      const violet = light ? '81,70,110' : '146,128,196'
      const mobile = w < 700
      c.clearRect(0, 0, w, h)
      const line = (x1: number, y1: number, x2: number, y2: number, color: string) => {
        c.strokeStyle = color
        c.beginPath()
        c.moveTo(x1, y1)
        c.lineTo(x2, y2)
        c.stroke()
      }
      const dot = (x: number, y: number, r: number, color: string) => {
        c.fillStyle = color
        c.beginPath()
        c.arc(x, y, Math.max(0.3, r), 0, Math.PI * 2)
        c.fill()
      }

      for (let i = 0; i < (mobile ? 30 : 70); i++) dot(((i * 0.618034) % 1) * w, ((i * 0.754877) % 1) * h * 0.6, i % 9 ? 0.6 : 1.1, `rgba(${silver},${0.22 + 0.12 * Math.sin(t * 0.4 + i * 3)})`)

      // 1. spacetime surface, revealed from the horizon forward
      const cols = mobile ? 22 : COLS
      const mesh = Array.from({ length: ROWS + 1 }, (_, j) => Array.from({ length: cols + 1 }, (_, i) => {
        const u = i / cols
        const v = j / ROWS
        const y = height(u, v, t)
        return [...project(u, v, y), y]
      }))
      const shown = ramp(age, 0.2, 2.8) * (ROWS + 1)
      mesh.forEach((row, j) => {
        if (ROWS - j > shown) return
        row.forEach((p, i) => {
          const side = 0.35 + 0.65 * Math.min(1, i / cols / 0.7)
          const bend = Math.min(1, Math.abs(p[3]) * 6)
          const alpha = (0.1 + bend * 0.3) * side * (1.25 - (j / ROWS) * 0.8) * (0.35 + level * 0.65)
          const color = `rgba(${bend > 0.55 ? silver : blue},${alpha})`
          if (i < cols) line(p[0], p[1], row[i + 1][0], row[i + 1][1], color)
          if (j < ROWS) line(p[0], p[1], mesh[j + 1][i][0], mesh[j + 1][i][1], color)
        })
      })

      // 2. particles: a slow current that swirls around the wells
      const count = mobile ? 45 : 170
      while (particles.length < count) particles.push(spawn())
      particles.length = count
      const fields = wells(t)
      particles.forEach((p, n) => {
        let du = 0.014 + 0.008 * Math.sin(p.v * 9 + t * 0.2)
        let dv = 0.01 * Math.sin(p.u * 7 - t * 0.16)
        for (const g of fields) {
          const x = p.u - g.u
          const z = p.v - g.v
          const f = (g.depth * 0.09) / (x * x * 3 + z * z + 0.05)
          du += -z * f - x * f * 0.18
          dv += x * f - z * f * 0.18
        }
        p.u += du * dt * 2
        p.v += dv * dt * 2
        if (p.u > 1.05 || p.u < -0.05 || p.v > 1.05 || p.v < -0.05) Object.assign(p, spawn(), { u: Math.random() * 0.2 })
        const [x, y, d] = project(p.u, p.v, height(p.u, p.v, t) + p.lift)
        p.trail.push([x, y])
        if (p.trail.length > 14) p.trail.shift()
        const alpha = ramp(age, 1.4 + (n % 20) * 0.1, 1.5) * level * (0.3 + 0.7 * p.u)
        c.strokeStyle = `rgba(${n % 7 ? blue : violet},${alpha * 0.35})`
        c.beginPath()
        p.trail.forEach(([tx, ty]) => c.lineTo(tx, ty))
        c.stroke()
        dot(x, y, 2.4 / d, `rgba(${silver},${alpha * 0.85})`)
      })

      // 3. pathways: an occasional signal, whose arrival sends a wave through the field
      const linked = ramp(age, 3, 2) * level
      const at = (i: number) => project(nodes[i][0], nodes[i][1], height(nodes[i][0], nodes[i][1], t) * 0.5 + nodes[i][2])
      if (!still && age > nextSignal) {
        let [a, b] = edges[Math.floor(Math.random() * edges.length)]
        if (Math.random() < 0.5) [a, b] = [b, a]
        signals.push({ a, b, born: t })
        nextSignal = age + 1.6 + Math.random() * 3.4
      }
      signals = signals.filter((s) => {
        const k = (t - s.born) / 2.2
        const [x1, y1] = at(s.a)
        const [x2, y2] = at(s.b)
        const mx = (x1 + x2) / 2
        const my = (y1 + y2) / 2 - 45
        const curve = (q: number) => [(1 - q) ** 2 * x1 + 2 * (1 - q) * q * mx + q * q * x2, (1 - q) ** 2 * y1 + 2 * (1 - q) * q * my + q * q * y2]
        if (k >= 1) {
          glow[s.b] = 1
          ripples.push({ u: nodes[s.b][0], v: nodes[s.b][1], born: t })
          return false
        }
        const fade = Math.sin(k * Math.PI) * linked
        c.strokeStyle = `rgba(${blue},${fade * 0.45})`
        c.beginPath()
        c.moveTo(x1, y1)
        c.quadraticCurveTo(mx, my, x2, y2)
        c.stroke()
        for (let i = 0; i < 10; i++) {
          const q = k - i * 0.018
          if (q < 0) break
          const [x, y] = curve(q)
          dot(x, y, 2.4 - i * 0.2, `rgba(${silver},${(1 - i / 10) * linked})`)
        }
        return true
      })
      ripples = ripples.filter((r) => t - r.born < 4)
      nodes.forEach((_, i) => {
        const [x, y] = at(i)
        glow[i] = Math.max(0, glow[i] - dt * 0.6)
        if (glow[i]) dot(x, y, 12 * glow[i], `rgba(${blue},${0.18 * glow[i] * linked})`)
        dot(x, y, 2, `rgba(${silver},${(0.4 + glow[i] * 0.6) * linked})`)
      })
    }

    const loop = (ms: number) => {
      frame = requestAnimationFrame(loop)
      if (ms - last < 32) return
      const dt = Math.min((ms - last) / 1000, 0.05)
      last = ms
      paint(ms / 1000, dt)
    }
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.75)
      w = innerWidth
      h = innerHeight
      el.width = w * dpr
      el.height = h * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (still) paint(8, 0)
    }
    const scroll = () => {
      let current = 'home'
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((s) => {
        const r = s.getBoundingClientRect()
        if (r.height && r.top < innerHeight / 2) current = s.id
      })
      section = current
      if (still) paint(8, 0)
    }
    const move = (e: PointerEvent) => {
      if (still || e.pointerType !== 'mouse') return
      mouse.x = e.clientX / w - 0.5
      mouse.y = e.clientY / h - 0.5
    }
    resize()
    scroll()
    if (!still) frame = requestAnimationFrame(loop)
    addEventListener('resize', resize)
    addEventListener('scroll', scroll, { passive: true })
    addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      removeEventListener('scroll', scroll)
      removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="cosmos" />
}
