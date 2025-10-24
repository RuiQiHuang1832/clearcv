import Template from '@/app/editor/BasicLayout/Template'
import { EntryOf } from '@/app/editor/types'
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
      />
    )
}
