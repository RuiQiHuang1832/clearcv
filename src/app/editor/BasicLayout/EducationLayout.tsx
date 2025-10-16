import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'
type EducationLayoutProps = Partial<EntryOf<'Education'>>

export default function EducationLayout({ ...props }: EducationLayoutProps) {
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
    <Stack className="flex-nowrap" align="start">
      <div className="flex-[3.5] min-w-0">
        <strong>{data?.title}</strong>
        {data?.subtitle && <em>, {data.subtitle}</em>}
        <article
          className="description"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(data?.description || ''),
          }}
        />
      </div>
      <Stack direction="col" className="flex-[0.8]" align="end" gap={1}>
        <div>
          {startDate && endDate
            ? `${startDate} - ${endDate}`
            : startDate && !endDate
            ? `${startDate} - Present`
            : startDate || endDate}
        </div>
      </Stack>
    </Stack>
  )
}
