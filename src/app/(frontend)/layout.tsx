import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { TopBar } from '@/components/layout/TopBar'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { site, whatsappHref } from '@/lib/site'
import { colors, tokensCss } from '@/lib/tokens'
import '@/styles/global.css'

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-figtree',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: `${site.name} | Lira, Uganda`, template: `%s | ${site.shortName}` },
  description: `${site.name}: a faith-founded university at ${site.address}. Find your programme and apply.`,
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: colors.green }

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={figtree.variable} style={{ colorScheme: 'light' }}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: tokensCss() }} />
      </head>
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton href={whatsappHref()} />
      </body>
    </html>
  )
}
