'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLightbox } from '@/components/lightbox'
import type { Photo } from '@/lib/content'

const img = (name: string, alt: string): Photo => ({ src: `/images/events/${name}.jpg`, alt, format: 'A' })
const events = [
  { kind: 'Conference', date: '15 December 2026', title: 'AWS Community Day Tunisia, Vol. 3', text: 'A day of talks and workshops organised around AWS: machine learning, agentic AI, business intelligence and AWS fundamentals.', tags: ['AWS', 'Cloud'], photos: [img('aws-team', 'Two participants at AWS Community Day'), img('aws-kit', 'AWS Community Day welcome kit')], agenda: ['Opening keynote: AWS Community', 'Machine Learning on AWS', 'Agentic AI with Strands Agents', 'Business Intelligence on AWS', 'Generative AI and AI Agents', 'AWS Fundamentals'] },
  { kind: 'Conference', date: 'TSYP 14', title: 'Tunisian Students and Young Professionals Congress', text: 'IEEE congress bringing together students and young professionals to exchange ideas and career paths.', tags: ['IEEE', 'Networking'], photos: [img('tsyp-booth', 'TSYP 14 booth area'), img('tsyp-wall', 'Participants in front of the TSYP 14 partner wall'), img('tsyp-group', 'Group of participants outdoors')] },
  { kind: 'Workshop', date: '20 November 2026', title: 'Digital Finance: FinTech and Fund Transfers', text: 'Workshop led by Mr. Kamel Rhayem, organised with the Zaghouan Business Center.', tags: ['FinTech', 'Digital finance'], photos: [img('finance', 'Digital finance workshop group with certificates')] },
  { kind: 'Workshop', date: 'Wave 1', title: 'Automated Testing with MIT Polytech', text: 'Hands-on software testing training by the IEEE ISET Zaghouan Student Branch in collaboration with MIT Polytech.', tags: ['Testing', 'Automation'], photos: [img('testing', 'Participants practising automated testing on laptops')] },
  { kind: 'Workshop', date: 'Hands-on', title: 'Arduino Workshop', text: 'Practical electronics and prototyping with Arduino boards and sensors.', tags: ['Arduino', 'Electronics'], photos: [] },
]
const filters = ['All', 'Conference', 'Workshop']

export function Workshops() {
  const [filter, setFilter] = useState('All')
  const open = useLightbox()
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
      <h3 className="font-serif text-3xl">Workshops and conferences</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className="rounded-full border border-border px-4 py-2 text-sm aria-pressed:border-primary aria-pressed:text-primary">{f}</button>
        ))}
      </div>
      <div className="mt-6 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {events.filter((e) => filter === 'All' || e.kind === filter).map((e) => (
          <article key={e.title} className="glass lift group overflow-hidden rounded-2xl">
            {e.photos.length > 0 ? (
              <button type="button" onClick={() => open(e.photos, 0, e.title)} aria-label={`Open gallery: ${e.title}`} className="relative block aspect-[16/10] w-full overflow-hidden">
                <Image src={e.photos[0].src} alt={e.photos[0].alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover object-[50%_30%] transition duration-700 group-hover:scale-105" />
                <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-3 py-1 text-xs text-white">{e.photos.length} ▣</span>
              </button>
            ) : (
              <div aria-hidden="true" className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-[#3b1d63] to-[#160f2d] font-mono text-sm text-[#c4a3ff]">&lt; arduino /&gt;</div>
            )}
            <div className="flex flex-col gap-3 p-5">
              <p className="flex justify-between gap-2 font-mono text-xs text-primary"><span>{e.kind}</span><span>{e.date}</span></p>
              <h4 className="font-serif text-xl">{e.title}</h4>
              <p className="text-sm text-muted-foreground">{e.text}</p>
              {e.agenda && (
                <details>
                  <summary className="cursor-pointer text-sm text-primary">Event programme</summary>
                  <ol className="mt-3 flex flex-col gap-2 border-l border-primary/40 pl-4 text-sm text-muted-foreground">
                    {e.agenda.map((a) => <li key={a}>{a}</li>)}
                  </ol>
                </details>
              )}
              <p className="flex flex-wrap gap-2 text-xs">{e.tags.map((t) => <span key={t} className="rounded-full border border-border px-2 py-1">{t}</span>)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
