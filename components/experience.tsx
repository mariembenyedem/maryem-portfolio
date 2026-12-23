'use client'

import { motion } from 'framer-motion'
import { events, leadership, type PortfolioEvent } from '@/lib/content'
import { PhotoFrame } from '@/components/photo-frame'
import { SectionHeading, ease } from '@/components/section-heading'
import { Certificates } from '@/components/certificates'
import { cn } from '@/lib/utils'

function DateTag({ date }: { date: string | null }) {
  if (date) return <span className="text-xs uppercase tracking-[0.25em] text-primary">{date}</span>
  return (
    <span
      className="w-fit rounded-sm border border-dashed border-primary/60 px-2 py-0.5 text-xs uppercase tracking-[0.2em] text-primary/90"
      title="Date to be verified"
    >
      Date to confirm
    </span>
  )
}

function EventRow({ event }: { event: PortfolioEvent }) {
  const gallery = event.photos.map((p) => p.photo)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease }}
      aria-labelledby={`${event.id}-title`}
      className="glass lift relative grid gap-6 rounded-2xl p-5 before:absolute before:-left-[1.6rem] before:top-8 before:size-3 before:rounded-full before:bg-[#e879c8] before:shadow-[0_0_14px_#e879c8] md:grid-cols-12 md:p-7 md:before:-left-[2.4rem]"
    >
      <div className="flex flex-col gap-3 md:col-span-7">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{event.kicker}</p>
        <h3 id={`${event.id}-title`} className="font-serif text-4xl font-medium leading-tight text-balance">
          {event.title}
        </h3>
        <DateTag date={event.date} />
        <p className="leading-relaxed text-muted-foreground text-pretty">{event.description}</p>
        <dl className="flex flex-col gap-3 border-t border-border pt-4 text-sm">
          {event.role && (
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-muted-foreground">Role</dt>
              <dd>{event.role}</dd>
            </div>
          )}
          {event.organiser && (
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 text-muted-foreground">With</dt>
              <dd>{event.organiser}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="grid grid-cols-2 content-center gap-3 md:col-span-5">
        {event.photos.map(({ photo }) => (
          <div key={photo.src} className={cn(event.photos.length === 1 && 'col-span-2')}>
            <PhotoFrame photo={photo} gallery={gallery} galleryTitle={event.title} sizes="220px" className="aspect-auto h-36 md:h-40" />
          </div>
        ))}
      </div>
    </motion.article>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience & leadership"
          aside="Student leadership, IEEE events and an internship, shown through the photos I kept."
        >
          Moments that <em className="italic text-primary">shaped</em> me
        </SectionHeading>

        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1, ease }}
          aria-labelledby="leadership-title"
          className="glass mt-14 grid gap-8 rounded-2xl p-6 md:grid-cols-12 md:gap-10 md:p-10"
        >
          <div className="flex flex-col gap-3 md:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">{leadership.since}</p>
            <h3 id="leadership-title" className="font-serif text-6xl italic text-[#e879c8] leading-none md:text-7xl">
              {leadership.role}
            </h3>
            <p className="font-serif text-2xl text-foreground/85">{leadership.organisation}</p>
          </div>
          <p className="text-lg leading-relaxed text-foreground/75 md:col-span-7 md:self-end text-pretty">
            {leadership.description}
          </p>
        </motion.article>

        <div className="mt-14 flex flex-col gap-6 border-l border-[#a855f7]/40 pl-5 md:pl-8">
          {events.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </div>

        <aside aria-labelledby="upcoming-title" className="mt-24 rounded-2xl border border-dashed border-primary/40 p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">Planned · January 2027</p>
          <h3 id="upcoming-title" className="mt-3 font-serif text-3xl md:text-4xl">TUNISYS internship</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Planned in the Monétique environment. Final activities are subject to confirmation.
          </p>
        </aside>

        <Certificates />
      </div>
    </section>
  )
}
