import { type ContentTitle } from '@/app/editor/ContentList'
import { Stack } from '@/components/ui/stack'
import { layoutMap } from './PageLayout'
interface SectionProps {
  data?: Record<string, string | Date>[]
  block: ContentTitle
}

export default function Section({ ...props }: SectionProps) {
  const Layout = layoutMap[props.block]
  if (!Layout) return null
  if (props.block === 'Skills') {
    return (
      <div className="w-full text-sm space-y-2">
        <h6 className="font-bold  bg-[#EEEEEE] text-center">{props.block}</h6>
        <div className="grid grid-cols-2 gap-4">
          {props.data?.map((item, index) => (
            <Layout key={`${props.block}-${index}`} data={item} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full text-sm space-y-2">
      <h6 className="font-bold  bg-[#EEEEEE] text-center">{props.block}</h6>
      <Stack direction="col" gap={3} align="stretch">
        {props.data?.map((item, index) => (
          <Layout key={`${props.block}-${index}`} data={item} />
        ))}
      </Stack>
    </div>
  )
}
