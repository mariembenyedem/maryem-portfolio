'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { fr } from '@/lib/fr'

const originals = new WeakMap<Text, string>()

function translate(toFrench: boolean) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    const now = node.data.trim()
    if (toFrench && fr[now] && fr[now] !== now) {
      originals.set(node, node.data)
      node.data = node.data.replace(now, fr[now])
    } else if (!toFrench && originals.has(node)) {
      node.data = originals.get(node)!
      originals.delete(node)
    }
  }
}

export function Preferences() {
  const [lang, setLang] = useState('en')
  const [light, setLight] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    try {
      setLang(localStorage.getItem('lang') ?? 'en')
      setLight(localStorage.getItem('theme') === 'light')
    } catch {}
    const onScroll = () => setProgress(window.scrollY / Math.max(1, document.body.scrollHeight - innerHeight))
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch {}
  }, [light])

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch {}
    translate(lang === 'fr')
    const observer = new MutationObserver(() => lang === 'fr' && translate(true))
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    return () => observer.disconnect()
  }, [lang])

  return (
    <>
      <div aria-hidden="true" className="fixed left-0 top-0 z-[70] h-0.5 bg-gradient-to-r from-[#a855f7] to-[#e879c8]" style={{ width: `${progress * 100}%` }} />
      <div className="glass fixed right-3 top-[4.6rem] z-[45] flex items-center gap-1 rounded-full p-1 text-xs">
        {['fr', 'en'].map((l) => (
          <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)} className="rounded-full px-3 py-2 font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground">{l === 'fr' ? 'FR' : 'ENG'}</button>
        ))}
        <button type="button" onClick={() => setLight(!light)} aria-label={light ? 'Dark mode' : 'Light mode'} className="rounded-full p-2">{light ? <Moon className="size-4" /> : <Sun className="size-4" />}</button>
      </div>
    </>
  )
}
