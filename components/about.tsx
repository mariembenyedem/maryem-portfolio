'use client'

import { motion } from 'framer-motion'
import { about, photos, site, type Segment } from '@/lib/content'
import { PhotoFrame } from '@/components/photo-frame'
import { Eyebrow, ease } from '@/components/section-heading'

function Text({ segments }: { segments: Segment[] }) {
  return segments.map((s, i) =>
    typeof s === 'string' ? (
      s
    ) : (
      <span key={i} className="text-primary">
        {s.hl}
      </span>
    ),
  )
}

const facts = [
  { label: 'Studying', value: `IT, Computer Networks · ${site.institution}` },
  { label: 'Based in', value: site.country },
  { label: 'Looking for', value: 'Internship in networking or IT infrastructure' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-12 md:gap-12 md:px-10 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1, ease }}
          className="glass mx-auto flex w-full max-w-[15rem] flex-col gap-4 self-start rounded-2xl p-4 text-center md:col-span-4 lg:col-span-3"
        >
          <PhotoFrame photo={photos.profile} sizes="220px" galleryTitle="About" />
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            {site.name} · {site.institution}
          </p>
        </motion.div>

        <div className="flex flex-col gap-10 md:col-span-8 lg:col-start-5">
          <div className="flex flex-col gap-6">
            <Eyebrow>About me</Eyebrow>
            <motion.h2
              id="about-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
              className="font-serif text-4xl font-medium leading-tight md:text-5xl text-balance"
            >
              <Text segments={about.lead} />
            </motion.h2>
          </div>

          <div className="flex flex-col gap-6">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.9, delay: i * 0.08, ease }}
                className={
                  i === about.paragraphs.length - 1
                    ? 'font-serif text-2xl italic leading-snug md:text-3xl text-pretty'
                    : 'max-w-2xl text-lg leading-relaxed text-foreground/75 text-pretty'
                }
              >
                <Text segments={p} />
              </motion.p>
            ))}
          </div>

          <dl className="grid gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="glass lift flex flex-col gap-2 rounded-xl p-4">
                <dt className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{f.label}</dt>
                <dd className="text-sm leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
