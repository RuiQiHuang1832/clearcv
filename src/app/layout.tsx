import { ThemeProvider } from '@/components/ui/theme-provider'
import { GeistSans } from 'geist/font/sans'
import type { Metadata } from 'next'
import { Toaster } from '@/components/ui/sonner'

import Footer from '@/components/common/Footer'
import './globals.css'
export const metadata: Metadata = {
  title: 'ClearCV',
  description: 'Form-driven resume builder with live preview and ATS-friendly exports.',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistSans.className}`}
      suppressHydrationWarning
    >
      <body className={` antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-dvh grid grid-rows-[1fr]">
            <main>{children}</main>
          </div>
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
