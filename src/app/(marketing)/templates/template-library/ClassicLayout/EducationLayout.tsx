import { EntryOf } from '@/app/editor/types'
import Template from './Template'

type EducationLayoutProps = Partial<EntryOf<'Education'>>

export default function EducationLayout({ ...props }: EducationLayoutProps) {
  const { data } = props

  return (
    <Template
      title={data?.title}
      subtitle={data?.subtitle}
      startDate={data?.startDate}
      endDate={data?.endDate}
      location={data?.location}
      description={data?.description}
    />
  )
}
