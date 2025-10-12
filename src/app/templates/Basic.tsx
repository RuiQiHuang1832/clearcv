import { AdditionalFieldId } from '@/app/editor/data/fields'
import { EntryOf, EntryType } from '@/app/editor/types'
import { Stack } from '@/components/ui/stack'
import { BookOpen, Briefcase, FolderGit2, Globe, Heart, Mail, MapPin, Phone } from 'lucide-react'
import { FaGithub, FaLinkedin, FaX } from 'react-icons/fa6'
import Section from './components/Section'
interface BasicProps extends Partial<EntryOf<'Main'>['data']> {
  additionalFields: AdditionalFieldId[] | undefined
  blocks: EntryType[]
  data: Record<string, string | Date>[][]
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
  return (
    <Stack direction="col" gap={1}>
      <h3 className="font-bold">{props.name}</h3>
      <p className="text-xl">{props.title}</p>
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
      <Stack direction="col" align="start" className="mt-5 w-full" gap={4}>
        {props.blocks.map((e, i) => {
          return <Section key={e + i} title={e} data={props.data[i]} block={props.blocks[i]} />
        })}
      </Stack>
    </Stack>
  )
}
