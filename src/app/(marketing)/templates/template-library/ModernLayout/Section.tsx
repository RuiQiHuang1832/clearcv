import { layoutMap } from '@/app/(marketing)/templates/template-library/BasicLayout/Basic'
import { type ContentTitle } from '@/app/editor/ContentList'
import { Separator } from '@/components/ui/separator'
import { Stack } from '@/components/ui/stack'
interface SectionProps {
  data?: Record<string, string | Date>[]
  block: ContentTitle
}

export default function Section({ ...props }: SectionProps) {
  const Layout = layoutMap[props.block]
  if (!Layout) return null
  return (
    <div className="w-full text-sm">
      <h6 className="font-bold ">{props.block}</h6>
      <Separator className=" !h-[2px] bg-black mb-2" />
      <Stack direction="col" gap={3} align="stretch">
        {props.data?.map((item, index) => (
          <Layout key={`${props.block}-${index}`} data={item} />
        ))}
      </Stack>
    </div>
  )
}
