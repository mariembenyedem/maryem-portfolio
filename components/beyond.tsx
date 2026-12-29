'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { beyond } from '@/lib/content'
import { PhotoFrame } from '@/components/photo-frame'
import { Eyebrow, ease } from '@/components/section-heading'

export function Beyond() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [60, -60])
  const [main, detail] = beyond.photos

  return (
    <section ref={ref} id="beyond" aria-labelledby="beyond-title" className="scroll-mt-16 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-12 md:gap-10 md:px-10 md:py-14">
        <div className="flex flex-col gap-8 md:col-span-6 md:self-center lg:col-span-5">
          <Eyebrow>Beyond technology</Eyebrow>
          <motion.h2
            id="beyond-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
            className="font-serif text-5xl font-medium leading-[1.05] md:text-6xl text-balance"
          >
            Where ideas <em className="italic text-primary">meet</em>
          </motion.h2>
          {beyond.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease }}
              className={
                i === 0
                  ? 'font-serif text-2xl leading-snug text-foreground/90 text-pretty'
                  : 'text-lg leading-relaxed text-muted-foreground text-pretty'
              }
            >
              {p}
            </motion.p>
          ))}
          <ul className="flex flex-wrap gap-x-4 gap-y-2 font-serif text-xl italic text-primary">
            {beyond.interests.map((item, i) => (
              <li key={item} className="flex items-center gap-4">
                {i > 0 && (
                  <span className="text-foreground/30" aria-hidden="true">
                    ·
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative w-full max-w-sm self-center justify-self-center md:col-span-5 md:col-start-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease }}
            className="ml-auto w-full sm:w-4/5"
          >
            <PhotoFrame photo={main} gallery={beyond.photos} galleryTitle="Beyond technology" sizes="(min-width: 768px) 40vw, 90vw" />
          </motion.div>
          <motion.div
            style={{ y: drift }}
            className="relative -mt-20 w-3/5 border-4 border-card rounded-2xl sm:-mt-28 sm:w-1/2 md:-ml-6"
          >
            <PhotoFrame photo={detail} gallery={beyond.photos} galleryTitle="Beyond technology" sizes="(min-width: 768px) 22vw, 55vw" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
