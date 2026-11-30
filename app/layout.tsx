import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import localFont from 'next/font/local'
import './globals.css'
import { ThemeProvider } from '../lib/theme-context'

const notoDevanagari = localFont({
  src: [
    { path: './fonts/noto-sans-devanagari-devanagari-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/noto-sans-devanagari-devanagari-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-devanagari',
  display: 'swap',
})

const notoTelugu = localFont({
  src: [
    { path: './fonts/noto-sans-telugu-telugu-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/noto-sans-telugu-telugu-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-telugu',
  display: 'swap',
})

const notoGurmukhi = localFont({
  src: [
    { path: './fonts/noto-sans-gurmukhi-gurmukhi-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/noto-sans-gurmukhi-gurmukhi-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-gurmukhi',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Together, We Can Make a Difference',
    template: '%s — UMEED',
  },
  description: 'UMEED connects people seeking support with community organizations and volunteers who can help.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

import { AuthProvider } from '../lib/auth-context'
export const dynamic = 'force-dynamic'

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#135b3a',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const nonce = (await headers()).get('x-nonce') ?? undefined

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${notoDevanagari.variable} ${notoTelugu.variable} ${notoGurmukhi.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('umeed-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}`,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
