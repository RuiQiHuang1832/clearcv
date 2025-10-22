import { Card, CardContent } from '@/components/ui/card'
import { Stack } from '@/components/ui/stack'

const SkeletonLine = ({ width }: { width: string }) => (
  <div className={`${width} h-4 bg-muted rounded`} />
)

export default function PreviewSkeleton() {
  return (
    <Stack direction="col" className="w-full">
      <Card className="w-full h-[11in] flex-none rounded-none animate-pulse">
        <CardContent className="flex flex-col gap-6 p-10">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <SkeletonLine width="w-1/3" />
              <div className="space-y-2">
                <SkeletonLine width="w-full" />
                <SkeletonLine width="w-5/6" />
                <SkeletonLine width="w-4/6" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </Stack>
  )
}
