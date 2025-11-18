import { EntryOf } from '@/app/editor/types'
import Template from './Template'
type ExperienceLayoutProps = Partial<EntryOf<'Experience'>>

export default function ExperienceLayout({ ...props }: ExperienceLayoutProps) {
  const { data } = props
  return (
    <Template
      layout="Experience"
      title={data?.title}
      subtitle={data?.employer}
      startDate={data?.startDate}
      endDate={data?.endDate}
      location={data?.location}
      description={data?.description}
    />
  )
}
