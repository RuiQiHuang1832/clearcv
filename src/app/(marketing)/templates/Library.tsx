'use client'
import { useResume } from '@/app/(editor)/editor/resume-store'
import { type TemplateId } from '@/app/(editor)/editor/types'
import resume_1 from '@/assets/templates/resume_1.png'
import resume_2 from '@/assets/templates/resume_2.png'
import resume_3 from '@/assets/templates/resume_3.png'
import resume_4 from '@/assets/templates/resume_4.png'
import resume_5 from '@/assets/templates/resume_5.png'
import resume_6 from '@/assets/templates/resume_6.png'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { AlertDialogDescription } from '@radix-ui/react-alert-dialog'
import Image, { type StaticImageData } from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
type TemplateList = {
  src: StaticImageData
  alt: string
  name: TemplateId
  description: string
}

const templates: TemplateList[] = [
  {
    src: resume_1,
    alt: 'Template_Basic',
    name: 'Basic',
    description:
      'Clean single-column layout focused on clarity and structure — ideal for formal roles.',
  },
  {
    src: resume_2,
    alt: 'Template_Modern',
    name: 'Modern',
    description: 'Refined two-column design with clear hierarchy and balanced typography.',
  },
  {
    src: resume_6,
    alt: 'Template_Classic',
    name: 'Classic',
    description: 'Elegant and efficient — a proven one-page design that highlights experience.',
  },
  {
    src: resume_3,
    alt: 'Template_Professional',
    name: 'Professional',
    description: 'Polished corporate style highlighting experience and achievements.',
  },
  {
    src: resume_4,
    alt: 'Template_Minimalist',
    name: 'Minimalist',
    description: 'Simple, spacious design that prioritizes readability and elegance.',
  },
  {
    src: resume_5,
    alt: 'Template_Creative',
    name: 'Creative',
    description: 'Vibrant, eye-catching layout with color accents for creative fields.',
  },
]

export default function Library() {
  const { dispatch } = useResume()

  const router = useRouter()

  const AlertD = ({
    children,
    template,
  }: Readonly<{
    children: React.ReactNode
    template: TemplateList
  }>) => {
    return (
      <AlertDialog>
        <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apply Template</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to apply the&nbsp;
              <strong className="text-[#6F839F]">{template.name}</strong> template to your resume?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                dispatch({
                  type: 'template/set',
                  payload: { templateId: template.name },
                })
                router.push('/resume/1')
              }}
            >
              Apply Template
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-20 gap-8 gap-y-10">
      {templates.map((template) => (
        <AlertD key={template.name} template={template}>
          <Stack
            className="group cursor-pointer"
            key={template.alt}
            direction="col"
            align="center"
            gap={2}
          >
            <div className=" border paper relative w-full aspect-3/4">
              <Image
                priority
                className="object-fit "
                fill
                src={template.src}
                alt={template.alt}
                id={template.alt}
                sizes="(max-width: 768px) 100vw, 500px"
              />
              <div
                className="pointer-events-none absolute inset-0
                 bg-[#1b222c2a] opacity-0 transition-opacity duration-300
                 group-hover:opacity-100"
              />
            </div>
            <Label htmlFor={template.alt} className="mt-2 text-center group-hover:underline">
              {template.name}{' '}
              {template.name.includes('Professional') ||
              template.name.includes('Minimalist') ||
              template.name.includes('Creative')
                ? '(Upcoming)'
                : ''}
            </Label>
            <p className=" text-muted-foreground line-clamp-2">{template.description}</p>
          </Stack>
        </AlertD>
      ))}
    </div>
  )
}
