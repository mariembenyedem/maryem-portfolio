'use client'

import { motion } from 'framer-motion'
import { Award, Boxes, Layers, Trophy } from 'lucide-react'
import { certificates, domains, events } from '@/lib/content'
import { projects } from '@/lib/projects'
import { ease } from '@/components/section-heading'

const awards = events.filter((e) => e.role?.includes('Best Ambassador')).length

const icons = [Boxes, Layers, Award, Trophy]

const stats = [
  { value: projects.filter((p) => p.status === 'Completed').length, label: 'Completed projects', href: '#projects' },
  { value: domains.length, label: 'Technical domains', href: '#focus' },
  { value: certificates.length, label: 'Certifications', href: '#experience' },
  { value: awards, label: 'Best Ambassador awards', href: '#experience' },
]

export function StatsStrip() {
  return (
    <section aria-label="Overview" className="mx-auto -mt-6 max-w-7xl px-6 pb-8 md:px-10">
      <ul className="glass grid grid-cols-2 gap-2 rounded-2xl p-3 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08, ease }}
          >
            <a href={s.href} className="lift flex h-full items-center gap-4 rounded-xl border border-transparent p-3">
              {(() => { const Icon = icons[i]; return <Icon className="size-7 shrink-0 text-[#527dad]" aria-hidden="true" /> })()}
              <span><span className="block font-serif text-3xl">{String(s.value).padStart(2, '0')}</span>
              <span className="block text-xs text-muted-foreground">{s.label}</span></span>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
