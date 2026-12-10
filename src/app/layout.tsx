import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { ReactNode } from 'react'
import { siteMetadata } from '@/lib/metadata'
import StructuredData from '@/components/StructuredData'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: './' },
  description: siteMetadata.description,
  metadataBase: new URL(siteMetadata.siteUrl),
  openGraph: {
    description: siteMetadata.description,
    locale: 'en_US',
    siteName: siteMetadata.title,
    title: siteMetadata.title,
    type: 'website',
    url: './'
  },
  robots: { follow: true, index: true },
  title: { default: siteMetadata.fullTitle, template: `%s | ${siteMetadata.title}` },
  twitter: {
    card: 'summary_large_image',
    creator: siteMetadata.authorUsername,
    description: siteMetadata.description,
    title: siteMetadata.title
  }
}

const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Before first paint: a saved light/dark choice goes on <html>; with none, the system decides. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <meta name="color-scheme" content="light dark" />
        {/* The top of the page is the hero stage. ThemeToggle keeps these in step with a saved choice. */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#cfcbc1" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1e2a2d" />
        {/* Dark Reader repaints pages; this site has its own palette. */}
        <meta name="darkreader-lock" />

        <StructuredData />
      </head>

      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {children}

        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
