import { type ContentTitle } from '@/app/editor/ContentList'
import { AdditionalFieldId } from '@/app/editor/data/fields'
import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import { EducationLayout, ExperienceLayout, ProfileLayout, ProjectsLayout, SkillsLayout } from '.'
import Section from './Section'

import localFont from 'next/font/local'

const cmuSerif = localFont({
  src: [
    { path: '../../../../../assets/fonts/cmunrm.ttf', weight: '400', style: 'normal' },
    { path: '../../../../../assets/fonts/cmunbx.ttf', weight: '700', style: 'normal' },
    { path: '../../../../../assets/fonts/cmunti.ttf', weight: '400', style: 'italic' },
    { path: '../../../../../assets/fonts/cmunbl.ttf', weight: '700', style: 'italic' },
  ],
  display: 'swap',
})
const cmuSerifHeader = localFont({
  src: [{ path: '../../../../../assets/fonts/cmunbx.ttf' }],
  display: 'swap',
})

interface PageLayoutProps extends Partial<EntryOf<'Main'>['data']> {
  firstPage?: boolean
  additionalFields?: AdditionalFieldId[] | undefined
  blocks: ContentTitle[]
  data: Record<string, string | Date>[][]
}

export const layoutMap: Partial<
  Record<ContentTitle, React.ComponentType<{ data: Record<string, string | Date> }>>
> = {
  Profile: ProfileLayout,
  'Professional Experience': ExperienceLayout,
  Education: EducationLayout,
  Skills: SkillsLayout,
  Projects: ProjectsLayout,
}

// const iconMap = {
//   email: Mail,
//   phone: Phone,
//   location: MapPin,
//   website: Globe,
//   linkedin: FaLinkedin,
//   visaStatus: Briefcase,
//   maritalStatus: Heart,
//   portfolio: FolderGit2,
//   twitter: FaX,
//   blog: BookOpen,
//   github: FaGithub,
// }

const requiredFields = ['email', 'phone', 'location'] as const
const optionalFields = [
  'website',
  'linkedin',
  'visaStatus',
  'maritalStatus',
  'portfolio',
  'twitter',
  'blog',
  'github',
] as const
export default function PageLayout({ ...props }: PageLayoutProps) {
  const { blocks, data, firstPage = false } = props

  return (
    <Stack className={`${cmuSerif.className} font-light`} direction="col" align="center" gap={0}>
      {firstPage && (
        <>
          <h1 className={` pb-0 ${cmuSerifHeader.className} tracking-wide text-trim mb-2`}>
            {props.name}
          </h1>
          <Stack justify="center" gap={0} className="mt-0 text-[13.5px] space-x-1">
            {[
              ...requiredFields,
              ...optionalFields.filter((key) => props.additionalFields?.includes(key)),
            ]
              .filter((key) => props[key])
              .map((key, index) => (
                <Stack key={key} gap={1} align="center">
                  {index !== 0 && <div>|</div>}

                  <div>{props[key]}</div>
                </Stack>
              ))}
          </Stack>
        </>
      )}
      <Stack direction="col" align="start" className="mt-3 w-full" gap={2}>
        {blocks.map((e, i) => {
          return (
            <div className={`w-full`} key={`${e}-${i}`}>
              <Section data={data[i]} block={blocks[i]} />
            </div>
          )
        })}
      </Stack>
    </Stack>
  )
}
