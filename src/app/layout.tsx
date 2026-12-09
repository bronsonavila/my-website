import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import { Instrument_Serif } from 'next/font/google'
import { ReactNode } from 'react'
import { siteMetadata } from '@/lib/metadata'
import StructuredData from '@/components/StructuredData'
import type { Metadata } from 'next'

const display = Instrument_Serif({
  display: 'swap',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-display',
  weight: '400'
})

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

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />

        <StructuredData />
      </head>

      <body className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable} antialiased`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {children}

        <Analytics />
      </body>
    </html>
  )
}
