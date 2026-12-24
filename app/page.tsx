import { CommandMenu } from '@/components/command-menu'
import { NetworkBackground } from '@/components/network-background'
import { Process } from '@/components/process'
import { StatsStrip } from '@/components/stats-strip'
import { About } from '@/components/about'
import { Beyond } from '@/components/beyond'
import { Contact } from '@/components/contact'
import { Experience } from '@/components/experience'
import { Terminal } from '@/components/terminal'
import { Hero } from '@/components/hero'
import { ProjectExplorer } from '@/components/project-explorer'
import { Providers } from '@/components/lightbox'
import { SiteNav } from '@/components/site-nav'
import { TechnicalFocus } from '@/components/technical-focus'

export default function Home() {
  return (
    <Providers>
      <NetworkBackground />
      <SiteNav />
      <main id="main">
        <Hero />
        <StatsStrip />
        <About />
        <TechnicalFocus />
        <ProjectExplorer />
        <Process />
        <Experience />
        <Beyond />
        <Contact />
      </main>
      <Terminal />
      <CommandMenu />
    </Providers>
  )
}