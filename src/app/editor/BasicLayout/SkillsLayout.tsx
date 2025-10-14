import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import DOMPurify from 'dompurify'
type SkillsLayoutProps = Partial<EntryOf<'Skills'>>

export default function SkillsLayout({ ...props }: SkillsLayoutProps) {
  const { data } = props
  return (
    <div>
      <Stack className="flex-nowrap" align="start">
        <div>
          <strong>{data?.skill}</strong>
          <article
            className="description"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data?.description || ''),
            }}
          />
        </div>
      </Stack>
    </div>
  )
}
