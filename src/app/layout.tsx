import { AnnouncementBar } from '@/components/common/AnnouncementBar'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/ui/theme-provider'
import { GeistSans } from 'geist/font/sans'
import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'ClearCV: Free Online Resume Builder | ATS-Friendly Templates',
  description: 'Form-driven resume builder with live preview and ATS-friendly exports.',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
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
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistSans.className}`}
    >
      <body className="antialiased ">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AnnouncementBar />

          {children}
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
