import Footer from '@/components/common/Footer'
import Navigation from '@/components/common/Navigation'

export default function MarketingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh grid grid-rows-[auto_1fr_auto] max-w-[1600px] mx-auto px-4 ">
      <Navigation />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
