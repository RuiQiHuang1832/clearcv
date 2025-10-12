import DOMPurify from 'dompurify'
import { EntryOf } from '@/app/editor/types'

type ProfileLayoutProps = Partial<EntryOf<'Profile'>>

export default function ProfileLayout({ ...props }: ProfileLayoutProps) {
  const { data } = props
  return (
    <article
      className="description"
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(data?.description || ''),
      }}
    />
  )
}
