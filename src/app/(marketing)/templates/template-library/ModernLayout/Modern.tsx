import { type ContentTitle } from '@/app/editor/ContentList'
import { AdditionalFieldId } from '@/app/editor/data/fields'
import { EntryOf } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import { BookOpen, Briefcase, FolderGit2, Globe, Heart, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { FaGithub, FaLinkedin, FaX } from 'react-icons/fa6'
import { toast } from 'sonner'
import { EducationLayout, ExperienceLayout, ProfileLayout, ProjectsLayout, SkillsLayout } from '.'
import Section from './Section'
interface BasicProps extends Partial<EntryOf<'Main'>['data']> {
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
export default function Modern({ ...props }: BasicProps) {
  const { blocks, data, firstPage = false } = props
  useEffect(() => {
    toast.info('Modern Layout is under development. Some features may not work as expected.')
  }, [])
  return (
    <Stack direction="col" align="start" gap={1}>
      {firstPage && (
        <>
          <h2 className="font-bold pb-0">{props.name}</h2>
          <p className="text-xl">{props.title}</p>
          <Stack justify="start" className="mt-3 flex-wrap gap-x-3 text-sm">
            {requiredFields.map((key) => {
              const Icon = iconMap[key]
              return (
                <Stack key={key} gap={2} align="center" className="flex-nowrap ">
                  <Icon size={16} /> {props[key]}
                </Stack>
              )
            })}
            {optionalFields.map((key) => {
              const Icon = iconMap[key]
              return (
                props.additionalFields?.includes(key) && (
                  <Stack key={key} gap={2} align="center" className="flex-nowrap ">
                    <Icon size={16} /> {props[key]}
                  </Stack>
                )
              )
            })}
          </Stack>
        </>
      )}
      <Stack direction="col" align="start" className="mt-5 w-full" gap={5}>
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
