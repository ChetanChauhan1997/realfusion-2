import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Roboto } from 'next/font/google'  // ✅ Import Roboto
import './globals.css'

export const metadata: Metadata = {
  title: 'RealFusion 1',
  description: 'Created by Chetan',
  generator: 'React',
}

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'], // you can add ['100','300','400','500','700','900'] if needed
  variable: '--font-roboto',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily}, ${roboto.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
  --font-roboto: ${roboto.variable};
}
        `}</style>
      </head>
      <body className={`${GeistSans.className} ${roboto.className}`}>
        {children}
      </body>
    </html>
  )
}
