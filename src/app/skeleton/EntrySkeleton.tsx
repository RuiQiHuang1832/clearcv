import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Stack } from '@/components/ui/stack'

const SkeletonLine = ({ width, height = 'h-5' }: { width: string; height?: string }) => (
  <div className={`${width} ${height} rounded bg-muted`}></div>
)

export default function EntrySkeleton() {
  return (
    <Stack direction="col" className="w-full">
      <Card className="w-full h-[400px] sticky animate-pulse flex-none">
        <CardHeader>
          <CardTitle>
            <SkeletonLine width="w-50" />
          </CardTitle>
          <CardDescription>
            <SkeletonLine width="w-75" />
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5 flex-1 flex flex-col  ">
          <SkeletonLine width="w-50" />
          <SkeletonLine width="w-full" height="h-50" />
        </CardContent>
      </Card>
    </Stack>
  )
}
