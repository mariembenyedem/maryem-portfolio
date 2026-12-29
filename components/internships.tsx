import { events } from '@/lib/content'
import { PhotoFrame } from '@/components/photo-frame'

const steg = events.find((e) => e.id === 'steg')!

export function Internships() {
  return (
    <section id="internships" aria-labelledby="internships-title" className="scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Professional world</p>
        <h2 id="internships-title" className="mt-3 font-serif text-3xl md:text-4xl">Internships</h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="glass lift flex flex-col gap-4 rounded-2xl p-6">
            <p className="flex justify-between gap-3 text-xs uppercase tracking-[0.2em] text-primary"><span>Completed</span><span>{steg.date}</span></p>
            <h3 className="font-serif text-3xl">STEG</h3>
            <p className="text-sm font-semibold">{steg.organiser}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{steg.description}</p>
            <div className="mt-auto">
              {steg.photos.map(({ photo }) => (
                <PhotoFrame key={photo.src} photo={photo} gallery={[photo]} galleryTitle="STEG" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-auto h-52" />
              ))}
            </div>
          </article>

          <article className="glass lift flex flex-col gap-4 rounded-2xl !border-dashed p-6">
            <p className="flex justify-between gap-3 text-xs uppercase tracking-[0.2em] text-primary"><span>Planned</span><span>January 2027</span></p>
            <h3 className="font-serif text-3xl">TUNISYS</h3>
            <p className="text-sm font-semibold">Monétique environment</p>
            <p className="text-sm leading-relaxed text-muted-foreground">Planned in the Monétique environment. Final activities are subject to confirmation.</p>
            <div aria-hidden="true" className="mt-auto flex h-52 items-center justify-center rounded-md border border-dashed border-primary/40 font-mono text-sm text-primary">&gt; starting January 2027_</div>
          </article>
        </div>
      </div>
    </section>
  )
}
