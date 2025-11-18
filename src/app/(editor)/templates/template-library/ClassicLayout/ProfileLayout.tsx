import { EntryOf } from '@/app/editor/types'
import Template from './Template'

type ProfileLayoutProps = Partial<EntryOf<'Profile'>>

export default function ProfileLayout({ ...props }: ProfileLayoutProps) {
  const { data } = props
  return <Template description={data?.description} layout="Profile" />
}
