import {
  EducationLayout,
  ExperienceLayout,
  ProfileLayout,
  ProjectsLayout,
  SkillsLayout,
} from '@/app/editor/BasicLayout'
import { type ContentTitle } from '@/app/editor/ContentList'
import { AdditionalFieldId } from '@/app/editor/data/fields'
import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import { BookOpen, Briefcase, FolderGit2, Globe, Heart, Mail, MapPin, Phone } from 'lucide-react'
import { FaGithub, FaLinkedin, FaX } from 'react-icons/fa6'
import Section from './components/Section'
interface BasicProps extends Partial<EntryOf<'Main'>['data']> {
  firstPage?: boolean
  additionalFields?: AdditionalFieldId[] | undefined
  blocks: ContentTitle[]
  data: Record<string, string | Date>[][]
  firstSectionRef?: React.Ref<HTMLDivElement> // new: attach to first section wrapper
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

const iconMap = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  website: Globe,
  linkedin: FaLinkedin,
  visaStatus: Briefcase,
  maritalStatus: Heart,
  portfolio: FolderGit2,
  twitter: FaX,
  blog: BookOpen,
  github: FaGithub,
}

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
export default function Basic({ ...props }: BasicProps) {
  const { blocks, data, firstPage = false, firstSectionRef } = props
  return (
    <Stack direction="col" gap={1}>
      {firstPage && (
        <>
          <h3 className="font-bold">{props.name}</h3>
          <p className="text-lg">{props.title}</p>
          <Stack justify="center" className="mt-3 flex-wrap gap-x-3 text-sm">
            {requiredFields.map((key) => {
              const Icon = iconMap[key]
              return (
                <span key={key} className="flex items-center gap-2">
                  <Icon size={16} /> {props[key]}
                </span>
              )
            })}
            {optionalFields.map((key) => {
              const Icon = iconMap[key]
              return (
                props.additionalFields?.includes(key) && (
                  <span key={key} className="flex items-center gap-2">
                    <Icon size={16} /> {props[key]}
                  </span>
                )
              )
            })}
          </Stack>
        </>
      )}
      <Stack direction="col" align="start" className="mt-5 w-full" gap={5}>
        {blocks.map((e, i) => {
          return (
            <div
              className={`w-full ${i === 0 ? firstSectionRef : ''}`}
              key={`${e}-${i}`}
              ref={i === 0 ? firstSectionRef : undefined}
            >
              <Section data={data[i]} block={blocks[i]} />
            </div>
          )
        })}
      </Stack>
    </Stack>
  )
}
