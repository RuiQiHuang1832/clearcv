import Template from '@/app/editor/BasicLayout/Template'
import { EntryOf } from '@/app/editor/types'
type SkillsLayoutProps = Partial<EntryOf<'Skills'>>

export default function SkillsLayout({ ...props }: SkillsLayoutProps) {
  const { data } = props
  return <Template description={data?.description} title={data?.skill} normalTitle={true} />
}
