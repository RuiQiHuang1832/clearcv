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

        <video
          className="mx-auto block w-full max-w-[50rem] rounded-xl"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/poster.jpg"
        >
          <source src="/test.mp4" type="video/mp4" />
        </video>
      </Stack>
    </div>
  )
}
