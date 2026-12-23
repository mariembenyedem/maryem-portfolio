'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import type { Photo, PhotoFormat } from '@/lib/content'
import { useLightbox } from '@/components/lightbox'
import { cn } from '@/lib/utils'

const aspect: Record<PhotoFormat, string> = {
  A: 'aspect-video',
  B: 'aspect-[4/5]',
  C: 'aspect-[3/2]',
}

type PhotoFrameProps = {
  photo: Photo
  sizes: string
  className?: string
  priority?: boolean
  /** Photos navigable in the lightbox, defaults to just this one */
  gallery?: Photo[]
  galleryTitle?: string
  interactive?: boolean
}

export function PhotoFrame({
  photo,
  sizes,
  className,
  priority,
  gallery,
  galleryTitle,
  interactive = true,
}: PhotoFrameProps) {
  const openLightbox = useLightbox()
  const list = gallery ?? [photo]
  const index = Math.max(0, list.indexOf(photo))

  const inner = (
    <>
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={photo.src || '/placeholder.svg'}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: photo.position ?? 'center' }}
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </motion.div>
      {interactive && (
        <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-background/70 text-foreground opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-4" aria-hidden="true" />
        </span>
      )}
    </>
  )

  const frameClass = cn(
    'group relative block w-full overflow-hidden rounded-md border border-foreground/10 bg-card shadow-2xl shadow-background/60',
    aspect[photo.format],
    className,
  )

  if (!interactive) return <div className={frameClass}>{inner}</div>

  return (
    <button
      type="button"
      onClick={() => openLightbox(list, index, galleryTitle)}
      className={cn(frameClass, 'cursor-zoom-in text-left')}
    >
      {inner}
      <span className="sr-only">Open photo in full size: {photo.alt}</span>
    </button>
  )
}
