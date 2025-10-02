'use client'
import { lazy, Suspense, useState } from 'react'
import { FiEdit3 } from 'react-icons/fi'

import { AddContentBtn } from '@/app/editor/components/AddContentBtn'
import { contents } from '@/app/editor/ContentList'
import Main from '@/app/editor/contents/Main'
import Section from '@/app/editor/Section'
import AlertD from '@/components/common/AlertDialog'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Stack } from '@/components/ui/stack'
import { MdOutlineMail, MdOutlinePinDrop, MdOutlineSmartphone } from 'react-icons/md'
import { toast } from 'sonner'

// Lazy load, only load when needed (user clicks), except Main which is the first section and always loaded
const componentMap = {
  Main: Main,
  Profile: lazy(() => import('@/app/editor/contents/Profile')),
  Experience: lazy(() => import('@/app/editor/contents/Experience')),
  Projects: lazy(() => import('@/app/editor/contents/Projects')),
  Education: lazy(() => import('@/app/editor/contents/Education')),
  Skills: lazy(() => import('@/app/editor/contents/Skills')),
}

export default function Editor() {
  const [showContentEditor, setShowContentEditor] = useState(false)
  const [currentSection, setCurrentSection] = useState('')
  const [addedSections, setAddedSections] = useState<string[]>(['Profile'])

  const handleSectionClick = (sectionName: string) => {
    setCurrentSection(sectionName)
    setShowContentEditor(true)
  }

  const handleDoneClick = () => {
    setShowContentEditor(false)
    setCurrentSection('')
  }

  const handleAddSection = (component: string) => {
    setAddedSections((prev) => [...prev, component])
  }

  const handleDeleteSection = (component: string) => {
    setAddedSections((prev) => prev.filter((section) => section !== component))
    setShowContentEditor(false)
    toast.info(`${component} block deleted!`, { position: 'top-center' })
  }

  const ContentEditor = currentSection
    ? componentMap[currentSection as keyof typeof componentMap]
    : null

  if (showContentEditor && ContentEditor) {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <Stack>
          <ContentEditor>
            <Stack className="w-full" justify="end">
              <Button onClick={handleDoneClick}>Save</Button>
              {currentSection !== 'Main' && (
                <AlertD
                  btnVariant="destructive"
                  trigger="Delete"
                  title="Delete Section"
                  description="Are you sure you want to delete this section? You can no longer recover this once deleted."
                  onAction={() => handleDeleteSection(currentSection)}
                  onActionTitle="Delete"
                ></AlertD>
              )}
            </Stack>
          </ContentEditor>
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
            <Button
              onClick={() => handleSectionClick('Main')}
              className="!p-5"
              size="icon"
              variant="ghost"
            >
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
      <Accordion type="single" collapsible className="w-full space-y-5">
        {addedSections.map((sectionName, i) => {
          const item = contents.find((c) => c.component === sectionName)
          if (!item) return null
          return (
            <Section
              onSectionClick={() => handleSectionClick(item.component)}
              key={item.title + i}
              {...item}
              item={i}
            />
          )
        })}
      </Accordion>
      <AddContentBtn onClick={(section) => handleAddSection(section)} />
    </Stack>
  )
}
