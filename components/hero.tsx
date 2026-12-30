'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { hero, photos, site } from '@/lib/content'
import { NetworkLab } from '@/components/network-lab'
import { ease } from '@/components/section-heading'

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
        <div className="flex flex-col gap-7 md:col-span-6">
          <motion.p {...rise(0.2)} className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{hero.label}</motion.p>
          <motion.h1 {...rise(0.35)} id="hero-title" className="font-serif text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl xl:text-[4rem] text-balance">
            Designing networks. <span className="text-primary">Understanding</span> the systems behind them.
          </motion.h1>
          <motion.p {...rise(0.5)} className="max-w-xl text-lg leading-relaxed text-foreground/75 text-pretty">{hero.description}</motion.p>
          <motion.div {...rise(0.65)} className="flex flex-wrap gap-3">
            <a href="#projects" className="btn-glow rounded-full px-6 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90">Explore architectures</a>
            <a href="#contact" className="rounded-full border border-foreground/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">Get in touch</a>
          </motion.div>
        </div>

        <motion.aside {...rise(0.5)} aria-label="Identity" className="relative mx-auto flex w-full max-w-xl flex-col gap-4 md:col-span-6">
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-[#527dad]/70 shadow-[0_0_24px_rgb(168_85_247/0.5)]">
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
          <NetworkLab />
        </motion.aside>
      </div>
    </section>
  )
}
