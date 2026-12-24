'use client'

import { useEffect, useRef } from 'react'

type Device = { x: number; y: number; kind: number; ip: string; glow: number; peers: number[] }
type Packet = { from: number; to: number; t: number; pink: boolean }

export function NetworkBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let frame = 0
    let last = 0
    let devices: Device[] = []
    let packets: Packet[] = []
    let pings: { x: number; y: number; r: number }[] = []
    const mouse = { x: -999, y: -999 }
    const pick = (list: number[]) => list[Math.floor(Math.random() * list.length)]

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const gap = w < 700 ? 130 : 180
      devices = []
      for (let gx = gap / 2; gx < w; gx += gap) {
        for (let gy = gap / 2; gy < h; gy += gap) {
          const i = devices.length
          devices.push({
            x: gx + (Math.random() - 0.5) * gap * 0.7,
            y: gy + (Math.random() - 0.5) * gap * 0.7,
            kind: i % 7 === 0 ? 0 : i % 3 === 0 ? 1 : 2,
            ip: `172.16.${i % 30}.${(i * 7) % 250 + 1}`,
            glow: 0,
            peers: [],
          })
        }
      }

      devices.forEach((a, i) => {
        devices
          .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
          .filter((n) => n.j !== i)
          .sort((m, n) => m.d - n.d)
          .slice(0, 2)
          .forEach(({ j }) => {
            if (!a.peers.includes(j)) a.peers.push(j)
            if (!devices[j].peers.includes(i)) devices[j].peers.push(i)
          })
      })

      packets = Array.from({ length: Math.ceil(devices.length / 3) }, (_, n) => {
        const from = Math.floor(Math.random() * devices.length)
        return { from, to: pick(devices[from].peers), t: Math.random(), pink: n % 4 === 0 }
      }).filter((p) => p.to !== undefined)
    }

    const line = (x1: number, y1: number, x2: number, y2: number, color: string) => {
      ctx.strokeStyle = color
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    const draw = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1

      devices.forEach((a, i) => {
        a.peers.forEach((j) => {
          if (j > i) line(a.x, a.y, devices[j].x, devices[j].y, 'rgba(196,163,255,0.12)')
        })
      })

      packets.forEach((p) => {
        p.t += dt * 0.6
        if (p.t >= 1) {
          const arrived = devices[p.to]
          arrived.glow = Math.max(arrived.glow, 0.6)
          const next = arrived.peers.filter((j) => j !== p.from)
          const to = next.length ? pick(next) : p.from
          p.from = p.to
          p.to = to
          p.t = 0
        }
        const a = devices[p.from]
        const b = devices[p.to]
        const x = a.x + (b.x - a.x) * p.t
        const y = a.y + (b.y - a.y) * p.t
        ctx.fillStyle = p.pink ? '#e879c8' : '#c4a3ff'
        ctx.fillRect(x - 3, y - 2, 6, 4)
      })

      pings = pings.filter((g) => g.r < 450)
      pings.forEach((g) => {
        g.r += dt * 420
        ctx.strokeStyle = `rgba(232,121,200,${Math.max(0, 1 - g.r / 450)})`
        ctx.beginPath()
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2)
        ctx.stroke()
        devices.forEach((d) => {
          if (Math.abs(Math.hypot(d.x - g.x, d.y - g.y) - g.r) < 14) d.glow = 1
        })
      })

      devices.forEach((d) => {
        const near = Math.hypot(d.x - mouse.x, d.y - mouse.y) < 170
        if (near) line(mouse.x, mouse.y, d.x, d.y, 'rgba(232,121,200,0.45)')
        d.glow = Math.max(0, d.glow - dt)
        const alpha = near ? 1 : 0.3 + d.glow * 0.7
        ctx.strokeStyle = `rgba(196,163,255,${alpha})`
        ctx.beginPath()
        if (d.kind === 0) {
          ctx.arc(d.x, d.y, 9, 0, Math.PI * 2)
          ctx.moveTo(d.x - 6, d.y - 6)
          ctx.lineTo(d.x + 6, d.y + 6)
          ctx.moveTo(d.x + 6, d.y - 6)
          ctx.lineTo(d.x - 6, d.y + 6)
        } else if (d.kind === 1) {
          ctx.rect(d.x - 11, d.y - 6, 22, 12)
          for (let k = -6; k <= 6; k += 4) {
            ctx.moveTo(d.x + k, d.y - 1)
            ctx.lineTo(d.x + k, d.y + 2)
          }
        } else {
          ctx.rect(d.x - 7, d.y - 6, 14, 10)
          ctx.moveTo(d.x - 5, d.y + 8)
          ctx.lineTo(d.x + 5, d.y + 8)
        }
        ctx.stroke()
        if (near || d.glow > 0.7) {
          ctx.fillStyle = 'rgba(245,241,250,0.7)'
          ctx.font = '10px monospace'
          ctx.fillText(d.ip, d.x + 14, d.y - 8)
        }
      })

      if (!still) frame = requestAnimationFrame(draw)
    }

    const restart = () => {
      cancelAnimationFrame(frame)
      build()
      frame = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const ping = (e: PointerEvent) => {
      if (!still) pings.push({ x: e.clientX, y: e.clientY, r: 0 })
    }

    restart()
    window.addEventListener('resize', restart)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', ping)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', restart)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', ping)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full opacity-60 mix-blend-screen" />
}