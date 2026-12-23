import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, JetBrains_Mono, Manrope } from 'next/font/google'
import './globals.css'

const display = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-display' })

const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Maryem Ben Yedem — IT Networks Student',
  description:
    'Portfolio of Maryem Ben Yedem, IT student at ISET Zaghouan specialising in computer networks, with interests in infrastructure, cloud computing and artificial intelligence.',
    openGraph: {
    title: 'Maryem Ben Yedem',
    description: 'IT Networks student at ISET Zaghouan. Infrastructure, cloud computing and the meeting point of technology and creativity.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080817',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
