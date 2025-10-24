import { Card, CardContent } from '@/components/ui/card'
import { Stack } from '@/components/ui/stack'

const SkeletonLine = ({ width, height = 'h-5' }: { width: string; height?: string }) => (
  <div className={`${width} ${height} rounded bg-muted`}></div>
)

const SkeletonGroup = ({ lines }: { lines: string[] }) => (
  <div className="space-y-3 mt-5">
    {lines.map((width, index) => (
      <SkeletonLine key={index} width={width} />
    ))}
  </div>
)

export default function EditorSkeleton() {
  return (
    <Stack direction="col" className="w-full">
      <Card className="w-full h-[228px] sticky animate-pulse flex-none">
        <CardContent className="space-y-5 flex-1 flex flex-col  ">
          <div className="space-y-2 my-auto">
            <Stack gap={3}>
              <Stack gap={2} align="start" direction="col">
                <SkeletonLine width="w-50" />
              </Stack>
            </Stack>
            <SkeletonLine width="w-1/6" height="h-4" />
            <SkeletonGroup lines={['w-1/2', 'w-1/3', 'w-1/4']} />
          </div>
        </CardContent>
      </Card>
      {Array.from({ length: 5 }).map((_, idx) => (
        <Card key={idx} className="w-full h-[76px] sticky animate-pulse flex-none  ">
          <CardContent className="my-auto">
            <SkeletonLine width="w-1/2" />
          </CardContent>
        </Card>
      ))}
    </Stack>
  )
}
