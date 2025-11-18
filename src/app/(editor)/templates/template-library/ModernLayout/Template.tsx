import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'

interface TemplateProps {
  title?: string
  subtitle?: string
  startDate?: Date
  endDate?: Date
  location?: string
  description?: string
  normalTitle?: boolean
}

export default function Template(props: TemplateProps) {
  const { title, subtitle, startDate, endDate, location, description, normalTitle = false } = props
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
  console.log('Rendering Modern Template')
  return (
    <Stack className="flex-nowrap" align="start" justify="between">
      <div className="flex-[3.5] ">
        {!normalTitle ? <strong>{title}</strong> : <div>{title}</div>}
        {subtitle && <span className="text-nowrap">, {subtitle}</span>}
        <article
          className="description modern"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(description || ''),
          }}
        />
      </div>
      {(startDate || endDate || location) && (
        <Stack direction="col" className="flex-[1]" align="end" gap={1}>
          <div>
            {formattedStartDate && formattedEndDate
              ? `${formattedStartDate} - ${formattedEndDate}`
              : formattedStartDate && !formattedEndDate
              ? `${formattedStartDate} - Present`
              : formattedStartDate || formattedEndDate}
          </div>
          {location && (
            <div className="text-right">
              <span className="break-words">{location}</span>
            </div>
          )}
        </Stack>
      )}
    </Stack>
  )
}
