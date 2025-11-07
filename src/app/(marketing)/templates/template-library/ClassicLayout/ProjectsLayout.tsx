import { EntryOf } from '@/app/editor/types'
import Template from './Template'
type ProjectsLayoutProps = Partial<EntryOf<'Projects'>>

export default function ProjectsLayout({ ...props }: ProjectsLayoutProps) {
  const { data } = props

  return (
    <Template
      title={data?.title}
      subtitle={data?.subtitle}
      startDate={data?.startDate}
      endDate={data?.endDate}
      description={data?.description}
      normalTitle={true}
    />
  )
}
