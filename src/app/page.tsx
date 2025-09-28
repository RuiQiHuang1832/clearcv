import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
export default function Home() {
  return (
    <div className="mx-auto mt-10 px-4 text-center ">
      <Stack direction="col">
        <h1 className="md:text-6xl text-5xl max-w-[20ch] mx-auto leading-tight">
          Build a clean, ATS-friendly resume in minutes.
        </h1>

        <p className="text-muted-foreground">
          No fluff. Just a focused builder with instant preview and on-click PDF export.
        </p>
        <Stack className="mt-5">
          <Button size="lg">Start Building</Button>
          <Button size="lg" variant="outline">
            Browse Templates
          </Button>
        </Stack>

        <video
          className="mx-auto block w-full max-w-[40rem] rounded-xl mt-10 "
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
