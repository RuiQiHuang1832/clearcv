'use client'
import { useResume } from '@/app/(editor)/editor/resume-store'
import { type TemplateId } from '@/app/(editor)/editor/types'
import resume_1 from '@/assets/templates/resume_1.png'
import resume_2 from '@/assets/templates/resume_2.png'
import resume_3 from '@/assets/templates/resume_3.png'
import resume_4 from '@/assets/templates/resume_4.png'
import resume_5 from '@/assets/templates/resume_5.png'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { capitalize } from 'lodash'
import Image, { type StaticImageData } from 'next/image'
import { useRouter } from 'next/navigation'
type TemplateList = {
  src: StaticImageData
  alt: string
  name: TemplateId
  description: string
}

const templates: TemplateList[] = [
  {
    src: resume_1,
    alt: 'Template_1',
    name: 'basic',
    description:
      'Clean single-column layout focused on clarity and structure — ideal for formal roles.',
  },
  {
    src: resume_2,
    alt: 'Template_2',
    name: 'modern',
    description: 'Refined two-column design with clear hierarchy and balanced typography.',
  },
  {
    src: resume_3,
    alt: 'Template_3',
    name: 'professional',
    description: 'Polished corporate style highlighting experience and achievements.',
  },
  {
    src: resume_4,
    alt: 'Template_4',
    name: 'minimalist',
    description: 'Simple, spacious design that prioritizes readability and elegance.',
  },
  {
    src: resume_5,
    alt: 'Template_5',
    name: 'creative',
    description: 'Vibrant, eye-catching layout with color accents for creative fields.',
  },
]

export default function Library() {
  const { dispatch } = useResume()

  const router = useRouter()
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-20 gap-4 gap-y-10">
      {templates.map((template) => (
        <Stack
          className="group cursor-pointer"
          key={template.alt}
          direction="col"
          align="center"
          gap={2}
          onClick={() => {
            dispatch({
              type: 'template/set',
              payload: { templateId: template.name },
            })
            router.push('/resume/1')
          }}
        >
          <div className="border paper relative w-full aspect-[8.5/11] ">
            <Image
              className="object-contain"
              fill
              src={template.src}
              alt={template.alt}
              id={template.alt}
            />
            <div
              className="pointer-events-none absolute inset-0
                 bg-[#1b222c2a] opacity-0 transition-opacity duration-300
                 group-hover:opacity-100"
            />
          </div>
          <Label htmlFor={template.alt} className="mt-2 text-center group-hover:underline">
            {capitalize(template.name)}
          </Label>
          <p className=" text-muted-foreground line-clamp-2">{template.description}</p>
        </Stack>
      ))}
    </div>
  )
}
