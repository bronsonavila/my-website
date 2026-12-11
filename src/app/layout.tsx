import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { ReactNode } from 'react'
import { siteMetadata } from '@/lib/metadata'
import StructuredData from '@/components/StructuredData'
import type { Metadata } from 'next'
import { HashlessLinks } from '@/components/HashlessLinks'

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
  robots: { follow: false, index: false },
  title: { default: siteMetadata.fullTitle, template: `%s | ${siteMetadata.title}` },
  twitter: {
    card: 'summary_large_image',
    creator: siteMetadata.authorUsername,
    description: siteMetadata.description,
    title: siteMetadata.title
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        {/* The top of the page is the hero stage. */}
        <meta name="theme-color" content="#1e2a2d" />
        {/* Dark Reader repaints pages; this site has its own palette. */}
        <meta name="darkreader-lock" />

        <StructuredData />
      </head>

      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {children}

        <HashlessLinks />

        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
