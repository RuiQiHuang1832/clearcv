import { ThemeProvider } from '@/components/ui/theme-provider'
import { GeistSans } from 'geist/font/sans'
import type { Metadata } from 'next'

// import Footer from '@/components/common/Footer'
// import Navigation from '@/components/common/Navigation'
import './globals.css'
export const metadata: Metadata = {
  title: 'DropToday',
  description:
    'A minimalist tracker that shows newly released games within the current 24-hour window.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body className={`container mx-auto px-4 antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-dvh grid grid-rows-[auto]">
            {/* <Navigation /> */}
            <main>{children}</main>
            {/* <Footer /> */}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
