'use client'

import { motion } from 'framer-motion'
import { certificates } from '@/lib/content'
import { PhotoFrame } from '@/components/photo-frame'
import { Eyebrow, ease } from '@/components/section-heading'

export function Certificates() {
  const gallery = certificates.map((c) => c.photo)

  return (
    <div className="mt-32 flex flex-col gap-12">
      <div className="flex flex-col gap-5">
        <Eyebrow>Certifications</Eyebrow>
        <h3 className="font-serif text-4xl font-medium md:text-5xl text-balance">
          Always <em className="italic text-primary">learning</em>
        </h3>
      </div>

      <ul className="grid gap-4 md:grid-cols-2">
        {certificates.map((cert, i) => (
          <motion.li
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, delay: i * 0.12, ease }}
            className="glass lift grid content-start items-center gap-4 rounded-2xl p-4 sm:grid-cols-[9rem_1fr]"
          >
            <PhotoFrame
              photo={cert.photo}
              gallery={gallery}
              galleryTitle="Certifications"
              sizes="160px"
            />
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <h4 className="font-serif text-2xl text-balance">{cert.title}</h4>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
              {cert.date && (
                <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-primary">{cert.date}</span>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
