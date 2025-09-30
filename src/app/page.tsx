import Footer from '@/components/common/Footer'
import Navigation from '@/components/common/Navigation'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import Link from 'next/link'
export default function Home() {
  return (
    <div className="max-w-[1600px] mx-auto px-4 text-center">
      <Navigation />

      <Stack direction="col">
        <h1 className="md:text-6xl text-5xl max-w-[20ch] mx-auto leading-tight">
          Build a clean, ATS-friendly resume in minutes.
        </h1>

        <p className="text-muted-foreground">
          No fluff. Just a focused builder with instant preview and on-click PDF export. Oh, and
          it&apos;s free.
        </p>
        <Stack className="mt-5">
          <Link href="/resume/1">
            <Button size="lg">Start Building</Button>
          </Link>
          <Link href="/templates">
            <Button size="lg" variant="outline">
              Browse Templates
            </Button>
          </Link>
        </Stack>

        <video
          className="mx-auto block w-full max-w-[45rem] rounded-xl my-10 "
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/poster.png"
        >
          <source src="/test.mp4" type="video/mp4" />
        </video>
      </Stack>
      <Footer />
    </div>
  )
}
