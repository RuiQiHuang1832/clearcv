import { type ContentTitle } from '@/app/editor/ContentList'
import { layoutMap } from '@/app/templates/Basic'
import { Separator } from '@/components/ui/separator'
interface SectionProps {
  data?: Record<string, string | Date>[]
  block: ContentTitle
}

export default function Section({ ...props }: SectionProps) {
  const Layout = layoutMap[props.block]
  if (!Layout) return null
  return (
    <div className="w-full text-sm">
      <h6 className="font-bold text-sm">{props.block}</h6>
      <Separator className=" !h-[2px] bg-black mb-2" />
      <div>
        {props.data?.map((item, index) => (
          <Layout key={`${props.block}-${index}`} data={item} />
        ))}
      </div>
    </div>
  )
}
