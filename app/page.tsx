import { CelestialBackground } from '@/components/celestial-background'
import { CommandMenu } from '@/components/command-menu'
import { Process } from '@/components/process'
import { StatsStrip } from '@/components/stats-strip'
import { About } from '@/components/about'
import { Beyond } from '@/components/beyond'
import { Contact } from '@/components/contact'
import { Experience } from '@/components/experience'
import { Terminal } from '@/components/terminal'
import { Preferences } from '@/components/preferences'
import { Tabs } from '@/components/tabs'
import { Workshops } from '@/components/workshops'
import { SideRail } from '@/components/side-rail'
import { Internships } from '@/components/internships'
import { Hero } from '@/components/hero'
import { ProjectExplorer } from '@/components/project-explorer'
import { Providers } from '@/components/lightbox'
import { SiteNav } from '@/components/site-nav'
import { TechnicalFocus } from '@/components/technical-focus'

export default function Home() {
  return (
    <Providers>
      <SiteNav />
      <SideRail />
      <main id="main">
        <Hero />
        <StatsStrip />
        <About />
        <Tabs label="Laboratory" tabs={[{ id: 'focus', name: 'Technical domains', content: <TechnicalFocus /> }, { id: 'method', name: 'My method', content: <Process /> }]} />
        <ProjectExplorer />
        <Internships />
        <Tabs label="Journey" tabs={[{ id: 'experience', name: 'Leadership and experience', content: <Experience /> }, { id: 'events', name: 'Workshops and conferences', content: <Workshops /> }]} />
        <Beyond />
        <Contact />
      </main>
      <Terminal />
      <CommandMenu />
      <Preferences />
      <CelestialBackground />
    </Providers>
  )
}