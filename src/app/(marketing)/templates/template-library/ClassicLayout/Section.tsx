import { type ContentTitle } from '@/app/editor/ContentList'
import { Separator } from '@/components/ui/separator'
import { Stack } from '@/components/ui/stack'
import { layoutMap } from './PageLayout'
interface SectionProps {
  data?: Record<string, string | Date>[]
  block: ContentTitle
}
function getLayoutName(name: ContentTitle) {
  switch (name) {
    case 'Professional Experience':
      return 'Experience'
    case 'Profile':
      return 'Summary'
    case 'Skills':
      return 'Technical Skills'
    default:
      return name
  }
}

export default function Section({ ...props }: SectionProps) {
  const Layout = layoutMap[props.block]
  const layoutName = getLayoutName(props.block)

  if (!Layout) return null
  return (
    <div className="w-full text-sm">
      <h6 className="tracking-wide !text-sm mb-0">
        <span className="text-lg">{layoutName.toUpperCase()[0]}</span>
        {layoutName.toUpperCase().slice(1)}
      </h6>
      <Separator className=" !h-[1px] bg-black mb-1" />
      <Stack direction="col" gap={3} align="stretch">
        {props.data?.map((item, index) => (
          <Layout key={`${props.block}-${index}`} data={item} />
        ))}
      </Stack>
    </div>
  )
}
