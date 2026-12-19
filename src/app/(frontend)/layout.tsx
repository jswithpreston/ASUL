import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { TopBar } from '@/components/layout/TopBar'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { getSite } from '@/lib/content'
import { fullImageUrl } from '@/lib/media'
import { INDEXABLE } from '@/lib/seo'
import { siteDefaults, whatsappHref } from '@/lib/site'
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
  title: { default: `${siteDefaults.name} | Lira, Uganda`, template: `%s | ${siteDefaults.shortName}` },
  description: `${siteDefaults.name}: a faith-founded university at ${siteDefaults.address}. Find your programme and apply.`,
  robots: INDEXABLE ? undefined : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: siteDefaults.name,
    locale: 'en_UG',
    images: [{ url: fullImageUrl('graduation-graduates-under-tents-6913', 1200) ?? '/brand/crest.webp' }],
  },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: colors.green }

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const site = await getSite()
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
        <WhatsAppButton href={whatsappHref(site)} />
      </body>
    </html>
  )
}
