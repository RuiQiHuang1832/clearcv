'use client'
import { Suspense, useState, useTransition } from 'react'
import { FiEdit3 } from 'react-icons/fi'

import Block from '@/app/editor/Block'
import { AddContentBtn } from '@/app/editor/components/AddContentBtn'
import { componentMap, contents } from '@/app/editor/ContentList'
import { useResume } from '@/app/editor/resume-store'
import { Entry, EntryOf, type BlockID, type EntryID, type EntryType } from '@/app/editor/types'
import AlertD from '@/components/common/AlertDialog'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Stack } from '@/components/ui/stack'
import { MdOutlineMail, MdOutlinePinDrop, MdOutlineSmartphone } from 'react-icons/md'
import { toast } from 'sonner'
import { AiOutlineLoading3Quarters } from 'react-icons/ai'

export default function Editor() {
  const [showContentEditor, setShowContentEditor] = useState(false)
  const [currentComponent, setCurrentComponent] = useState<EntryType>('')
  const { state, dispatch } = useResume()

  const handleEntryClick = (component: EntryType, blockId: BlockID, entryId: EntryID) => {
    dispatch({
      type: 'entry/select',
      payload: {
        blockId,
        entryId,
        data: { id: entryId, blockId, type: component },
      },
    })
    setCurrentComponent(component)
    setShowContentEditor(true)
  }

  const handleSave = (changes: Partial<Entry>) => {
    startTransition(() => {
      dispatch({ type: 'entry/update', payload: { entryId: state.selectedEntryId!, changes } })
      dispatch({
        type: 'entry/select',
        payload: { entryId: null, blockId: null },
      })
      setShowContentEditor(false)
      setCurrentComponent('')
    })
  }

  const handleAddBlock = (component: EntryType) => {
    dispatch({ type: 'block/add', payload: { component } })
  }

  const handleRemoveEntry = (blockId: BlockID, entryId: EntryID) => {
    dispatch({ type: 'entry/remove', payload: { blockId, entryId } })
    setShowContentEditor(false)
    toast.info(`An entry has been deleted!`, { position: 'top-center' })
  }

  const ContentEditor = currentComponent
    ? componentMap[currentComponent as keyof typeof componentMap]
    : null

  const main = state.entriesById['main']?.data as EntryOf<'Main'>['data']

  const [isPending, startTransition] = useTransition()

  if (showContentEditor && ContentEditor) {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <Stack>
          <ContentEditor entryId={state.selectedEntryId!} onSubmit={handleSave}>
            <Stack className="w-full mt-5" justify="end">
              <Button type="submit" variant="outline">
                {isPending && <AiOutlineLoading3Quarters className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? 'Saving...' : 'Save'}
              </Button>
              {currentComponent !== 'Main' && (
                <AlertD
                  trigger="Delete"
                  title="Delete Entry"
                  description="Are you sure you want to delete this entry? You can no longer recover this once deleted."
                  onAction={() => handleRemoveEntry(state.selectedBlockId!, state.selectedEntryId!)}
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
            <div className="p-0 text-xl">{main?.name || 'Your Name'}</div>
            <p className="text-muted-foreground text-lg">{main?.title || 'Title'}</p>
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
              <MdOutlineMail size="1.2rem"></MdOutlineMail>
              {main?.email || 'Email'}
            </Stack>
            <Stack gap={2}>
              <MdOutlineSmartphone size="1.2rem"></MdOutlineSmartphone>
              {main?.phone || 'Phone'}
            </Stack>
            <Stack gap={2}>
              <MdOutlinePinDrop size="1.2rem"></MdOutlinePinDrop>
              {main?.location || 'Location'}
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Accordion type="single" collapsible className="w-full space-y-5">
        {state.blockOrder.map((blockId) => {
          const block = state.blocksById[blockId]
          const item = contents.find((c) => c.component === block.component)
          if (!item) return null
          return (
            <Block
              onEntryClick={(blockId, entryId) =>
                handleEntryClick(item.component, blockId, entryId)
              }
              key={blockId}
              blockId={blockId}
              {...item}
            />
          )
        })}
      </Accordion>
      <AddContentBtn onClick={(c) => handleAddBlock(c)} />
    </Stack>
  )
}
