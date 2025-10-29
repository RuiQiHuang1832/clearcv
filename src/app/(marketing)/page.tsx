import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import Image from 'next/image'
import Link from 'next/link'
export default function Home() {
  return (
    <div className="text-center min-h-screen">
      <div className="pointer-events-none ">
        <div className="relative">
          <Image
            draggable={false}
            src="/top-grid.svg"
            alt="Background"
            fill
            className="z-auto !w-[90%] mx-auto !h-[350px] opacity-50 object-fit    [mask-image:linear-gradient(to_bottom,white_70%,transparent_100%),linear-gradient(to_left,white_70%,transparent_100%),linear-gradient(to_right,white_70%,transparent_100%)]
    [mask-composite:intersect] [-webkit-mask-composite:destination-in]
    [mask-repeat:no-repeat] [mask-size:100%_90%]"
          />
        </div>
        <Image
          draggable={false}
          src="/bot-grid.svg"
          alt="Background"
          fill
          className="z-auto mx-auto !h-[100vh] object-cover opacity-50 object-center translate-y-20 [mask-image:linear-gradient(to_top,white_0%,transparent_100%),linear-gradient(to_left,white_60%,transparent_100%),linear-gradient(to_right,white_60%,transparent_100%)]
    [mask-composite:intersect] [-webkit-mask-composite:destination-in]
    [mask-repeat:no-repeat] [mask-size:100%_100%] "
        />
      </div>
      <Stack direction="col" className="space-y-5">
        <h1 className="md:text-6xl text-5xl max-w-[20ch] mx-auto leading-tight">
          Build a clean, <span className="text-[#BD9F65]">ATS-friendly</span> resume in minutes.
        </h1>

        <p className="text-muted-foreground">
          No fluff. Just a focused builder with instant preview and on-click PDF export. No sign-up
          required. <span className="text-[#799C72]">Oh, and it&apos;s free</span>.
        </p>
        <Stack>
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
          className="mx-auto block w-full max-w-[45rem] rounded-xl  z-10"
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
    </div>
  )
}
