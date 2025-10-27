import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import Image from 'next/image'
import Link from 'next/link'
export default function Home() {
  return (
    <div className="text-center ">
      <div className="pointer-events-none">
        <Image
          draggable={false}
          src="/top-grid.svg"
          alt="Background"
          fill
          objectFit="cover"
          className="z-auto !w-[90%] mx-auto !h-[300px] opacity-30 object-cover    [mask-image:linear-gradient(to_bottom,white_60%,transparent_100%),linear-gradient(to_left,white_80%,transparent_100%),linear-gradient(to_right,white_80%,transparent_100%)]
    [mask-composite:intersect] [-webkit-mask-composite:destination-in]
    [mask-repeat:no-repeat] [mask-size:100%_100%]"
        />
        <Image
          draggable={false}
          src="/bot-grid.svg"
          alt="Background"
          fill
          objectFit="cover"
          className="z-auto mx-auto !h-screen opacity-50 object-center [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%),linear-gradient(to_left,white_90%,transparent_100%),linear-gradient(to_right,white_90%,transparent_100%)]
    [mask-composite:intersect] [-webkit-mask-composite:destination-in]
    [mask-repeat:no-repeat] [mask-size:100%_100%]"
        />
      </div>
      <Stack direction="col" className="space-y-3">
        <h1 className="md:text-6xl text-5xl max-w-[20ch] mx-auto leading-tight">
          Build a clean, ATS-friendly resume in minutes.
        </h1>

        <p className="text-muted-foreground">
          No fluff. Just a focused builder with instant preview and on-click PDF export. Oh, and
          it&apos;s free.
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
