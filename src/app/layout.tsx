import type { Metadata } from 'next'
import Link from 'next/link'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/geist'
import '@fontsource-variable/jetbrains-mono'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { profile } from '@/lib/data'

export const metadata: Metadata = {
  icons: {
    icon: { url: '/gi.svg', type: 'image/svg+xml', sizes: 'any' },
    apple: { url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
  },
  metadataBase: new URL('https://godricikeji.vercel.app'),
  title: { default: 'Godric Ikeji — Frontend Developer', template: '%s | Godric Ikeji' },
  description: 'Godric Ikeji’s frontend development portfolio, featuring Kivesta, CollaboBoard, and Phoenix SMS.',
  openGraph: {
    type: 'website',
    siteName: 'Vista',
    title: 'Godric Ikeji — Frontend Developer',
    description: 'Selected software projects, technical skills, and contact information.',
    images: [{ url: '/projects/collaboboard.webp', width: 1280, height: 800, alt: 'CollaboBoard workspace' }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="frame footer-inner">
            <Link className="wordmark" href="/">{profile.name}</Link>
            <nav aria-label="Social profiles" className="inline-links">
              {profile.socials.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  )
}
