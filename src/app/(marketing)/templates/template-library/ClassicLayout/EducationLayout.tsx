import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'
type EducationLayoutProps = Partial<EntryOf<'Education'>>

export default function EducationLayout({ ...props }: EducationLayoutProps) {
  const { title, subtitle, startDate, endDate, location, description } = props.data || {}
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
          <div className={`tracking-wider font-bold text-base text-trim my-1`}>{title}</div>
          {subtitle && <div className="text-nowrap italic text-[15px]">{subtitle}</div>}
        </div>
        {(startDate || endDate || location) && (
          <Stack direction="col" className={`flex-[1] text-base `} align="end" gap={0}>
            {location && (
              <div className={`text-right `}>
                <div className="break-words text-trim my-1 ">{location}</div>
              </div>
            )}
            <div className={`italic`}>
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
  // return (
  //   <Template
  //     title={data?.title}
  //     subtitle={data?.subtitle}
  //     startDate={data?.startDate}
  //     endDate={data?.endDate}
  //     location={data?.location}
  //     description={data?.description}
  //   />
  // )
}
