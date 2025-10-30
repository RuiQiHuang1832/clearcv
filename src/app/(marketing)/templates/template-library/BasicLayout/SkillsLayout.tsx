import { EntryOf } from '@/app/editor/types'
import Template from './Template'
type SkillsLayoutProps = Partial<EntryOf<'Skills'>>

export default function SkillsLayout({ ...props }: SkillsLayoutProps) {
  const { data } = props
  return <Template description={data?.description} title={data?.skill} normalTitle={true} />
}
