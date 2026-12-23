'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export const ease = [0.22, 1, 0.36, 1] as const

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary', className)}>
      <span className="h-px w-8 bg-primary" aria-hidden="true" />
      {children}
    </span>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  children,
  aside,
}: {
  id: string
  eyebrow: string
  children: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease }}
      className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex flex-col gap-5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="font-serif text-5xl font-medium leading-[1.05] md:text-6xl lg:text-7xl text-balance">
          {children}
        </h2>
      </div>
      {aside && <div className="max-w-xs text-sm leading-relaxed text-muted-foreground md:pb-2">{aside}</div>}
    </motion.div>
  )
}
