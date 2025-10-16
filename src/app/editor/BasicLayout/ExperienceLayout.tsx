import Template from '@/app/editor/BasicLayout/Template'
import { EntryOf } from '@/app/editor/types'
type ExperienceLayoutProps = Partial<EntryOf<'Experience'>>

export default function ExperienceLayout({ ...props }: ExperienceLayoutProps) {
  const { data } = props
  return (
    <Template
      title={data?.title}
      subtitle={data?.employer}
      startDate={data?.startDate}
      endDate={data?.endDate}
      location={data?.location}
      description={data?.description}
    />
  )
}
