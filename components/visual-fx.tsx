'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CelestialBackground } from '@/components/celestial-background'
import './visual.css'

// Draws on a canvas only while it is visible; a single still frame if motion is reduced
function useCanvas(draw: (c: CanvasRenderingContext2D, w: number, h: number, t: number, m: { x: number; y: number }) => void, ready: unknown) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = ref.current
    const c = el?.getContext('2d')
    if (!el || !c) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const m = { x: -999, y: -999 }
    let frame = 0
    let visible = true
    const paint = (t: number) => {
      const { width, height } = el.getBoundingClientRect()
      if (el.width !== Math.round(width) || el.height !== Math.round(height)) {
        el.width = Math.round(width)
        el.height = Math.round(height)
      }
      c.clearRect(0, 0, el.width, el.height)
      draw(c, el.width, el.height, still ? 0 : t / 1000, m)
      if (!still && visible) frame = requestAnimationFrame(paint)
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      m.x = e.clientX - r.left
      m.y = e.clientY - r.top
    }
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(paint)
    })
    seen.observe(el)
    addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      removeEventListener('pointermove', move)
    }
  }, [ready])
  return ref
}

export function VisualFx() {
  const [hosts, setHosts] = useState<{ beyond: HTMLElement | null; contact: HTMLElement | null }>({ beyond: null, contact: null })
  const [sent, setSent] = useState(0)
  const ring = useRef<HTMLDivElement>(null)

  // Network score: five staff lines that bend near the cursor, packets as notes
  const score = useCanvas((c, w, h, t, m) => {
    const y = (line: number, x: number) => {
      const near = Math.max(0, 1 - Math.hypot(x - m.x, h / 2 - m.y) / 160)
      return h * 0.2 + line * h * 0.15 + Math.sin(x * 0.04 - t * 4) * near * 5
    }
    c.strokeStyle = 'rgba(139,187,234,0.28)'
    for (let l = 0; l < 5; l++) {
      c.beginPath()
      for (let x = 0; x <= w; x += 8) c.lineTo(x, y(l, x))
      c.stroke()
    }
    c.fillStyle = 'rgba(139,187,234,0.85)'
    for (let n = 0; n < 9; n++) {
      const x = (n * 0.137 * w + t * 24) % w
      const l = (n * 3) % 5
      c.beginPath()
      c.ellipse(x, y(l, x), 5, 3.5, -0.4, 0, Math.PI * 2)
      c.fill()
      c.fillRect(x + 4, y(l, x) - 16, 1, 16)
    }
  }, hosts.beyond)

  useEffect(() => {
    setHosts({ beyond: document.getElementById('beyond'), contact: document.getElementById('contact') })

    // Traced frames, once per section
    const frames = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        ;(e.target as HTMLElement).dataset.traced = ''
        frames.unobserve(e.target)
      })
    }, { threshold: 0.05 })
    document.querySelectorAll<HTMLElement>('main section[id]:not(#home)').forEach((s) => {
      s.dataset.frame = ''
      frames.observe(s)
    })

    // Blueprint lens, cursor ring, and the origin of the project window
    const move = (e: PointerEvent) => {
      const home = document.getElementById('home')
      if (home) {
        const r = home.getBoundingClientRect()
        home.style.setProperty('--mx', `${e.clientX - r.left}px`)
        home.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      if (!ring.current) return
      ring.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      ring.current.dataset.on = (e.target as Element).closest('a, button, [role="button"]') ? 'link' : 'idle'
    }
    const click = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--ox', `${e.clientX}px`)
      document.documentElement.style.setProperty('--oy', `${e.clientY}px`)
    }
    const pulse = () => setSent((n) => n + 1)
    addEventListener('pointermove', move)
    addEventListener('click', click, true)
    addEventListener('transmission', pulse)
    return () => {
      frames.disconnect()
      removeEventListener('pointermove', move)
      removeEventListener('click', click, true)
      removeEventListener('transmission', pulse)
    }
  }, [])

  return (
    <>
      <CelestialBackground />
      <div ref={ring} aria-hidden="true" className="fx-ring" />
      <a href="#home" aria-label="Back to top" className="fx-top">↑</a>
      {hosts.beyond && createPortal(<canvas ref={score} aria-hidden="true" className="fx-score" />, hosts.beyond)}
      {hosts.contact && createPortal(
        <svg aria-hidden="true" className="fx-fibres" viewBox="0 0 1000 300" preserveAspectRatio="none">
          {[0, 60, 120, 180, 240, 300].map((y) => (
            <g key={y}>
              <path d={`M0 ${y} C 300 ${y}, 350 150, 650 150`} />
              {sent > 0 && <path key={sent} className="fx-pulse" pathLength={1} d={`M0 ${y} C 300 ${y}, 350 150, 650 150`} />}
            </g>
          ))}
        </svg>,
        hosts.contact,
      )}
    </>
  )
}
