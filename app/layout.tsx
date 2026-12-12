import type { Metadata, Viewport } from 'next'
import { Inter, Roboto_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import Script from 'next/script'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#22c55e',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://pickleballatx.org'),
  // Google's recommended AdSense site-verification method; server-rendered into <head>.
  other: {
    'google-adsense-account': 'ca-pub-1749871118217579',
  },
  title: {
    default: 'Pickleball ATX - Complete Guide to Austin Pickleball Courts',
    template: '%s | Pickleball ATX'
  },
  description: 'Discover the best pickleball courts in Austin, Texas. Find free and paid courts, hours, locations, amenities, and book your next game. Your complete Austin pickleball directory.',
  keywords: [
    'pickleball austin',
    'austin pickleball courts',
    'pickleball atx',
    'austin pickleball',
    'free pickleball courts austin',
    'indoor pickleball austin',
    'outdoor pickleball austin',
    'pickleball courts near me',
    'austin recreation pickleball',
    'best pickleball austin'
  ],
  authors: [{ name: 'Pickleball ATX' }],
  creator: 'Pickleball ATX',
  publisher: 'Pickleball ATX',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pickleballatx.org',
    siteName: 'Pickleball ATX',
    title: 'Pickleball ATX - Complete Guide to Austin Pickleball Courts',
    description: 'Discover the best pickleball courts in Austin, Texas. Find free and paid courts, hours, locations, amenities, and book your next game.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pickleball ATX - Austin Pickleball Courts Directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pickleball ATX - Complete Guide to Austin Pickleball Courts',
    description: 'Discover the best pickleball courts in Austin, Texas. Find free and paid courts, hours, locations, and more.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon-16x16.png',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://pickleballatx.org',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${robotoMono.variable}`}>
      <head>
        {/*
          Ezoic integration REMOVED 15 Sep 2026.

          Ezoic declined pickleballatx.org for monetization ("not eligible for re-review"),
          so the four scripts that were here on 13-15 Sep — the two gatekeeperconsent CMP
          scripts, ezojs.com/ezoic/sa.min.js, and the ezstandalone init — could never serve
          an ad. Keeping them was pure cost: extra third-party requests on every page load,
          a Core Web Vitals penalty, and a CMP-injected "Privacy Preferences" consent
          section for advertising that does not exist.

          If a display network is ever added here, note what we learned: the CMP must load
          BEFORE the ad script, and Next's <Script strategy="beforeInteractive"> silently
          drops data-cfasync (irrelevant on Vercel, matters behind Cloudflare).
        */}
        {/*
          Google AdSense — restored Oct 2026 to reapply (removed 17 Aug for the Ezoic attempt;
          Ezoic then declined PB permanently on 15 Sep).

          A plain <script> rather than next/script on purpose: the old version used
          <Script strategy="afterInteractive">, which in the App Router is injected client-side
          and is NOT in the server HTML — a common cause of AdSense site-verification failing.
          This renders in the initial HTML. The google-adsense-account meta tag in `metadata`
          above is a second verification path.

          No ad units placed yet: reapply first; units come after approval.
        */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1749871118217579"
          crossOrigin="anonymous"
        />
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Pickleball ATX',
              url: 'https://pickleballatx.org',
              description: 'Complete directory of pickleball courts in Austin, Texas',
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://pickleballatx.org/search?q={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Pickleball ATX',
              url: 'https://pickleballatx.org',
              logo: 'https://pickleballatx.org/images/logo.png',
              description: 'Your comprehensive guide to pickleball courts in Austin, Texas',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Austin',
                addressRegion: 'TX',
                addressCountry: 'US'
              }
            })
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <GoogleAnalytics />
<Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        {/*
          AvantLink affiliate application site-ownership check (application 1698273), added 12 Dec 2026.
          Emitted as raw HTML so the "&" in the URL stays literal (React writes it as &amp;, which AvantLink's check rejected).
          Remove once AvantLink confirms ownership; it is only needed for verification.
        */}
        <div
          hidden
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html:
              '<script type="text/javascript" src="http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=b269f80d59f463bbfeb535fa6b2d90bcad56d97d"></script>',
          }}
        />
      </body>
    </html>
  )
}

