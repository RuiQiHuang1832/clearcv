'use client'
import { lazy, Suspense, useState } from 'react'
import { FiEdit3 } from 'react-icons/fi'

import { AddContentBtn } from '@/app/editor/components/AddContentBtn'
import { contents } from '@/app/editor/ContentList'
import Main from '@/app/editor/contents/Main'
import { useResume } from '@/app/editor/resume-store'
import Section from '@/app/editor/Section'
import { EntryID, SectionID } from '@/app/editor/types'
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
  const [currentComponent, setCurrentComponent] = useState('')
  const { state, dispatch } = useResume()

  const handleEntryClick = (component: string, sectionId: SectionID, entryId: EntryID) => {
    dispatch({
      type: 'entry/select',
      payload: { sectionId, entryId, data: state.entriesById[entryId].data },
    })
    setCurrentComponent(component)
    setShowContentEditor(true)
  }

  const handleDoneClick = () => {
    dispatch({
      type: 'entry/select',
      payload: { entryId: null, sectionId: null },
    })
    setShowContentEditor(false)
    setCurrentComponent('')
  }

  const handleAddSection = (component: string) => {
    dispatch({ type: 'section/add', payload: { component } })
  }

  const handleRemoveEntry = (sectionId: SectionID, entryId: EntryID) => {
    dispatch({ type: 'entry/remove', payload: { sectionId, entryId } })
    setShowContentEditor(false)
    toast.info(`An entry has been deleted!`, { position: 'top-center' })
  }

  const ContentEditor = currentComponent
    ? componentMap[currentComponent as keyof typeof componentMap]
    : null

  if (showContentEditor && ContentEditor) {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <Stack>
          <ContentEditor>
            <Stack className="w-full" justify="end">
              <Button variant="outline" onClick={handleDoneClick}>
                Save
              </Button>
              {currentComponent !== 'Main' && (
                <AlertD
                  trigger="Delete"
                  title="Delete Entry"
                  description="Are you sure you want to delete this entry? You can no longer recover this once deleted."
                  onAction={() =>
                    handleRemoveEntry(state.selectedSectionId!, state.selectedEntryId!)
                  }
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
              onClick={() => handleEntryClick('Main', 'main', 'main')}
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
        {state.sectionOrder.map((sectionID) => {
          const section = state.sectionsById[sectionID]
          const item = contents.find((c) => c.component === section.component)
          if (!item) return null
          return (
            <Section
              onEntryClick={(sectionId, entryId) =>
                handleEntryClick(item.component, sectionId, entryId)
              }
              key={sectionID}
              {...item}
              sectionId={sectionID}
            />
          )
        })}
      </Accordion>
      <AddContentBtn onClick={(c) => handleAddSection(c)} />
    </Stack>
  )
}
