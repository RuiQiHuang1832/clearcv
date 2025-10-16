import Template from '@/app/editor/BasicLayout/Template'
import { EntryOf } from '@/app/editor/types'

type ProfileLayoutProps = Partial<EntryOf<'Profile'>>

export default function ProfileLayout({ ...props }: ProfileLayoutProps) {
  const { data } = props
  return <Template description={data?.description} />
}
