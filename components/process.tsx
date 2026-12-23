'use client'

import { motion } from 'framer-motion'
import { FileText, Network, Search, ShieldCheck, Terminal } from 'lucide-react'
import { SectionHeading, ease } from '@/components/section-heading'

const steps = [
  { Icon: Search, title: 'Analyse', text: 'Understand the need, the constraints and the users before touching a device.' },
  { Icon: Network, title: 'Design', text: 'Plan hierarchy, segmentation and addressing, for example VLSM from a single block.' },
  { Icon: Terminal, title: 'Configure', text: 'Build and configure the topology in a lab such as Cisco Packet Tracer.' },
  { Icon: ShieldCheck, title: 'Verify', text: 'Test connectivity and redundancy, then correct what fails.' },
  { Icon: FileText, title: 'Document', text: 'Record addressing, topology and decisions so someone else can understand them.' },
]

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-16 border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading id="process-title" eyebrow="Engineering method" aside="The way I approach a network project, from requirement to documentation.">
          Analysis before <em className="text-primary">configuration</em>
        </SectionHeading>
        <ol className="mt-16 grid gap-6 md:grid-cols-5">
          {steps.map(({ Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="glass lift relative flex flex-col gap-3 rounded-2xl p-5"
            >
              <span className="flex items-center justify-between">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </span>
              <h3 className="font-serif text-2xl">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
