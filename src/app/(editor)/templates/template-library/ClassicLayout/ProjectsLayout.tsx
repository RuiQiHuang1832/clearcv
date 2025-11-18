import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'
type ProjectsLayoutProps = Partial<EntryOf<'Projects'>>

export default function ProjectsLayout({ ...props }: ProjectsLayoutProps) {
  const { title, subtitle, startDate, endDate, description } = props.data || {}
  const formattedStartDate = startDate
    ? new Date(startDate).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      })
    : ''
  const formattedEndDate = endDate
    ? new Date(endDate).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      })
    : ''
  return (
    <div className={` ms-4`}>
      <Stack>
        <div>
          <Stack gap={1} align="center" className="text-base">
            <div className="tracking-normal font-bold  text-trim my-1 underline">{title}</div>{' '}
            {subtitle && (
              <>
                <span>|</span>
                <div className="text-nowrap italic  text-trim my-1">{subtitle}</div>
              </>
            )}
          </Stack>
        </div>
        {(startDate || endDate || location) && (
          <Stack direction="col" className={`flex-[1] text-base`} align="end" gap={0}>
            <div>
              {formattedStartDate && formattedEndDate
                ? `${formattedStartDate} - ${formattedEndDate}`
                : formattedStartDate && !formattedEndDate
                ? `${formattedStartDate} - Present`
                : formattedStartDate || formattedEndDate}
            </div>
          </Stack>
        )}
      </Stack>
      <article
        className={`description classic ms-2`}
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(description || ''),
        }}
      />
    </div>
  )
}
