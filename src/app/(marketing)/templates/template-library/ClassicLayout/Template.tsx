import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'

interface TemplateProps {
  layout?: string | undefined
  title?: string
  subtitle?: string
  startDate?: Date
  endDate?: Date
  location?: string
  description?: string
  normalTitle?: boolean
}

export default function Template(props: TemplateProps) {
  const {
    layout = undefined,
    title,
    subtitle,
    startDate,
    endDate,
    location,
    description,
    normalTitle = false,
  } = props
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
  console.log('Rendering Classic Template')

  return (
    <div className={` ${layout != 'Profile' && `ms-4`}`}>
      <Stack>
        <div>
          <div
            className={`tracking-normal ${!normalTitle && `font-bold`} text-base text-trim my-1`}
          >
            {title}
          </div>
          {subtitle && <div className="text-nowrap italic text-[15px]">{subtitle}</div>}
        </div>
        {(startDate || endDate || location) && (
          <Stack direction="col" className={`flex-[1] text-base`} align="end" gap={0}>
            <div className={`text-trim my-1`}>
              {formattedStartDate && formattedEndDate
                ? `${formattedStartDate} - ${formattedEndDate}`
                : formattedStartDate && !formattedEndDate
                ? `${formattedStartDate} - Present`
                : formattedStartDate || formattedEndDate}
            </div>
            {location && (
              <div className={`text-right text-trim my-1`}>
                <span className="break-words ">{location}</span>
              </div>
            )}
          </Stack>
        )}
      </Stack>
      <article
        className={`description classic ${layout != 'Profile' && `ms-2`}`}
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(description || ''),
        }}
      />
    </div>
  )
}
