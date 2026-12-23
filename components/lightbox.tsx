'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Photo } from '@/lib/content'

type LightboxState = { photos: Photo[]; index: number; title?: string } | null

const LightboxContext = createContext<(photos: Photo[], index: number, title?: string) => void>(() => {})

export function useLightbox() {
  return useContext(LightboxContext)
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LightboxState>(null)
  const open = useCallback((photos: Photo[], index: number, title?: string) => {
    setState({ photos, index, title })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LightboxContext.Provider value={open}>
        {children}
        <AnimatePresence>{state && <LightboxDialog state={state} setState={setState} />}</AnimatePresence>
      </LightboxContext.Provider>
    </MotionConfig>
  )
}

function LightboxDialog({
  state,
  setState,
}: {
  state: NonNullable<LightboxState>
  setState: (s: LightboxState) => void
}) {
  const { photos, index, title } = state
  const photo = photos[index]
  const many = photos.length > 1
  const closeRef = useRef<HTMLButtonElement>(null)

  const go = useCallback(
    (dir: 1 | -1) => setState({ ...state, index: (index + dir + photos.length) % photos.length }),
    [state, index, photos.length, setState],
  )

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setState(null)
      if (many && e.key === 'ArrowRight') go(1)
      if (many && e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, many, setState])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} photos` : 'Photo viewer'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[60] flex flex-col bg-background/95 backdrop-blur-sm"
      onClick={() => setState(null)}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {title}
          {many && (
            <span className="ml-3 text-primary">
              {index + 1} / {photos.length}
            </span>
          )}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setState(null)}
          className="flex size-10 items-center justify-center rounded-full border border-foreground/20 transition-colors hover:border-primary hover:text-primary"
        >
          <X className="size-4" aria-hidden="true" />
          <span className="sr-only">Close photo viewer</span>
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={photo.src + index}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={photo.src || '/placeholder.svg'} alt={photo.alt} fill sizes="100vw" className="object-contain" />
          </motion.div>
        </AnimatePresence>

        {many && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/20 bg-background/60 transition-colors hover:border-primary hover:text-primary md:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/20 bg-background/60 transition-colors hover:border-primary hover:text-primary md:right-6"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
              <span className="sr-only">Next photo</span>
            </button>
          </>
        )}
      </div>
      <p className="px-6 pb-6 text-center text-sm text-muted-foreground text-pretty" onClick={(e) => e.stopPropagation()}>
        {photo.alt}
      </p>
    </motion.div>
  )
}
