'use client'

import { useEffect, useState } from 'react'

// Groups long sections. Menu links (#id) open the matching tab.
export function Tabs({ label, tabs }: { label: string; tabs: { id: string; name: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].id)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const id = (e.target as Element).closest('a[href^="#"]')?.getAttribute('href')?.slice(1)
      if (tabs.some((t) => t.id === id)) setActive(id!)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [tabs])

  return (
    <div>
      <div role="group" aria-label={label} className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6 pt-8 md:px-10">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === active} onClick={() => setActive(t.id)} className="glass rounded-full px-5 py-2.5 text-sm aria-pressed:!border-primary aria-pressed:text-primary">{t.name}</button>
        ))}
      </div>
      {tabs.map((t) => <div key={t.id} hidden={t.id !== active}>{t.content}</div>)}
    </div>
  )
}
