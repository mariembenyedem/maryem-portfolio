'use client'

import { useEffect, useState } from 'react'
import { Briefcase, Building2, FlaskConical, FolderKanban, Heart, Home, Mail, User } from 'lucide-react'

const items = [
  ['home', 'Home', Home], ['about', 'About', User], ['focus', 'Lab', FlaskConical], ['projects', 'Projects', FolderKanban],
  ['internships', 'Internships', Building2], ['experience', 'Experience', Briefcase], ['beyond', 'Beyond', Heart], ['contact', 'Contact', Mail],
] as const

export function SideRail() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      for (const [id] of items) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < innerHeight / 3) current = id
      }
      setActive(current)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav aria-label="Sections" className="glass fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1 rounded-2xl p-2 xl:flex">
      {items.map(([id, name, Icon]) => (
        <a key={id} href={`#${id}`} aria-current={id === active ? 'true' : undefined} className="flex w-[4.75rem] flex-col items-center gap-1 rounded-xl border border-transparent py-2.5 text-[11px] text-muted-foreground aria-[current]:border-primary/60 aria-[current]:bg-primary/10 aria-[current]:text-primary">
          <Icon className="size-5" aria-hidden="true" />
          <span>{name}</span>
        </a>
      ))}
    </nav>
  )
}
