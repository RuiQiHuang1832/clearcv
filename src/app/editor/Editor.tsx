'use client'
import { lazy, Suspense, useState } from 'react'
import { FiEdit3 } from 'react-icons/fi'
import { IoBriefcase } from 'react-icons/io5'
import { MdOutlineMail, MdOutlinePinDrop, MdOutlineSmartphone } from 'react-icons/md'

import Section from '@/app/editor/Section'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Stack } from '@/components/ui/stack'
import { FaIdCard, FaRegFolderOpen } from 'react-icons/fa6'
import { IoSchoolSharp } from 'react-icons/io5'

// Lazy load, only load when needed (user clicks)
const componentMap = {
  Profile: lazy(() => import('@/app/editor/contents/Profile')),
  Experience: lazy(() => import('@/app/editor/contents/Experience')),
}
const data = [
  {
    section: 'Profile',
    component: 'Profile',
    content:
      'Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.',
    icon: <FaIdCard />,
  },
  {
    section: 'Professional Experience',
    component: 'Experience',
    content:
      'Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.',
    icon: <IoBriefcase />,
  },
  {
    section: 'Projects',
    component: 'Projects',
    content:
      'Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.',
    icon: <FaRegFolderOpen />,
  },
  {
    section: 'Education',
    component: 'Education',
    content:
      'Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.',
    icon: <IoSchoolSharp />,
  },
]

export default function Editor() {
  const [showContentEditor, setShowContentEditor] = useState(false)
  const [currentSection, setCurrentSection] = useState('')

  const handleSectionClick = (sectionName: string) => {
    setCurrentSection(sectionName)
    setShowContentEditor(true)
  }

  const handleDoneClick = () => {
    setShowContentEditor(false)
    setCurrentSection('')
  }

  const ContentEditor = currentSection
    ? componentMap[currentSection as keyof typeof componentMap]
    : null

  if (showContentEditor && ContentEditor) {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <Stack>
          <ContentEditor />
          <Card className="w-full">
            <Button onClick={handleDoneClick} size="lg" className="mx-auto px-20 py-8 text-xl">
              Done
            </Button>
          </Card>
        </Stack>
      </Suspense>
    )
  }
  return (
    <Stack direction="col" gap={5}>
      <Card className="gap-3 w-full">
        <CardHeader>
          <CardTitle className="">
            <div className="p-0 text-xl">Ben Huang</div>
            <p className="text-muted-foreground text-lg">Frontend Developer</p>
          </CardTitle>
          <CardAction>
            <Button className="!p-5" size="icon" variant="ghost">
              <FiEdit3 className="size-5" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Stack align="start" direction="col">
            <Stack gap={2}>
              <MdOutlineMail size="1.2rem"></MdOutlineMail>huangben32@gmail.com
            </Stack>
            <Stack gap={2}>
              <MdOutlineSmartphone size="1.2rem"></MdOutlineSmartphone>5105002295
            </Stack>
            <Stack gap={2}>
              <MdOutlinePinDrop size="1.2rem"></MdOutlinePinDrop>Oakland, California
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Accordion type="single" collapsible className="w-full space-y-5" defaultValue="item-0">
        {data.map((item, i) => (
          <Section
            onSectionClick={() => handleSectionClick(item.component)}
            key={item.section}
            {...item}
            item={i}
          />
        ))}
      </Accordion>
    </Stack>
  )
}
