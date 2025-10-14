import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'
type ExperienceLayoutProps = Partial<EntryOf<'Experience'>>

export default function ExperienceLayout({ ...props }: ExperienceLayoutProps) {
  const { data } = props
  const startDate = data?.startDate
    ? new Date(data?.startDate).toLocaleDateString('en-US', {
        month: '2-digit',
        year: 'numeric',
      })
    : ''
  const endDate = data?.endDate
    ? new Date(data?.endDate).toLocaleDateString('en-US', {
        month: '2-digit',
        year: 'numeric',
      })
    : ''
  return (
    <div>
      <Stack className="flex-nowrap" align="start">
        <div>
          <strong>{data?.title}</strong>,<span>{data?.employer}</span>
          <article
            className="description"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data?.description || ''),
            }}
          />
        </div>
        <Stack gap={1}>
          <div>
            {startDate && endDate
              ? `${startDate} - ${endDate}`
              : startDate && !endDate
              ? `${startDate} - Present`
              : startDate || endDate}
          </div>
          <div>
            <em>{data?.location}</em>
          </div>
        </Stack>
      </Stack>
    </div>
  )
}
