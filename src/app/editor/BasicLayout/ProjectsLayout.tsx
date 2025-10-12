import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'
type ProjectsLayoutProps = Partial<EntryOf<'Projects'>>

export default function ProjectsLayout({ ...props }: ProjectsLayoutProps) {
  const { data } = props
  const startDate = new Date(data?.startDate as Date).toLocaleDateString('en-US', {
    month: '2-digit',
    year: 'numeric',
  })
  const endDate = new Date(data?.endDate as Date).toLocaleDateString('en-US', {
    month: '2-digit',
    year: 'numeric',
  })
  return (
    <div>
      <Stack className="flex-nowrap" align="start">
        <div>
          <strong>{data?.title}</strong>,<span>{data?.subtitle}</span>
          <article
            className="description"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data?.description || ''),
            }}
          />
        </div>
        <div>
          {startDate} - {endDate}
        </div>
      </Stack>
    </div>
  )
}
