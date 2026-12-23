'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { hero, photos, site } from '@/lib/content'
import { ease } from '@/components/section-heading'

const nodes = [
  [8, 20], [26, 48], [14, 78], [46, 30], [58, 72], [78, 22], [90, 58], [70, 90],
] as const
const links = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [5, 6], [4, 6], [4, 7]] as const

const chips = [
  { label: 'Networking', href: '#focus' },
  { label: 'Infrastructure', href: '#focus' },
  { label: 'Cloud', href: '#focus' },
  { label: 'AI', href: '#focus' },
  { label: 'IEEE', href: '#experience' },
]

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[46rem] md:min-h-[88svh] items-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38rem_38rem_at_76%_42%,rgb(168_85_247/0.32),transparent_70%)]" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 pb-16 pt-28 md:grid-cols-12 md:items-center md:px-10">
        <div className="flex flex-col gap-7 md:col-span-7">
          <motion.p {...rise(0.2)} className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{hero.label}</motion.p>
          <motion.h1 {...rise(0.35)} id="hero-title" className="font-serif text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl xl:text-7xl text-balance">
            Designing networks. <em>Understanding</em> the systems behind them.
          </motion.h1>
          <motion.p {...rise(0.5)} className="max-w-xl text-lg leading-relaxed text-foreground/75 text-pretty">{hero.description}</motion.p>
          <motion.div {...rise(0.65)} className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-glow rounded-full px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90">Explore architectures</a>
            <a href="#contact" className="rounded-full border border-foreground/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">Get in touch</a>
          </motion.div>
        </div>

        <motion.aside {...rise(0.5)} aria-label="Identity" className="relative mx-auto flex w-full max-w-sm flex-col gap-4 md:col-span-5">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="orbit pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#e879c8" strokeOpacity=".45" strokeWidth=".25" />
            <circle cx="50" cy="50" r="47" fill="none" stroke="#c4a3ff" strokeOpacity=".2" strokeWidth=".2" />
            {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r=".8" fill="#c4a3ff" />)}
            {links.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#a855f7" strokeOpacity=".35" strokeWidth=".2" />)}
          </svg>
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-[#e879c8]/70 shadow-[0_0_24px_rgb(168_85_247/0.5)]">
                <Image src={photos.profile.src} alt={photos.profile.alt} fill sizes="80px" style={{ objectPosition: photos.profile.position }} className="object-cover" />
              </div>
              <div>
                <p className="font-serif text-xl leading-tight">{site.name}</p>
                <p className="font-mono text-xs text-primary">● {site.institution}</p>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="block rounded-full border border-primary/30 px-3 py-1 font-mono text-xs transition-colors hover:bg-primary hover:text-primary-foreground">{c.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-5 font-mono text-[13px] leading-relaxed" aria-label="Profile summary as code">
            <div className="mb-3 flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-foreground/20" /><span className="size-2.5 rounded-full bg-foreground/20" /><span className="size-2.5 rounded-full bg-primary/70" />
            </div>
            <p><span className="text-primary">const</span> engineer = {"{"}</p>
            <p className="pl-4">field: <span className="text-foreground/70">&quot;Computer Networks&quot;</span>,</p>
            <p className="pl-4">tools: <span className="text-foreground/70">[&quot;Packet Tracer&quot;, &quot;Python&quot;, &quot;Linux&quot;]</span>,</p>
            <p className="pl-4">exploring: <span className="text-foreground/70">[&quot;Cloud&quot;, &quot;AI&quot;]</span>,</p>
            <p className="pl-4">seeking: <span className="text-foreground/70">&quot;networking internship&quot;</span>,</p>
            <p>{"}"}</p>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
