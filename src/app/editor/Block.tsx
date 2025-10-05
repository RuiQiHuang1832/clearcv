'use client'
import Draggable from '@/app/editor/Draggable'
import { useResume } from '@/app/editor/resume-store'
import AlertD from '@/components/common/AlertDialog'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import { type EntryID, type EntryType, type BlockID } from './types'

interface ContentProps {
  blockId: string
  title: string
  icon: React.ReactNode
  onEntryClick: (blockId: BlockID, entryId: EntryID) => void
  component: EntryType
}

export default function Block({ blockId, title, icon, onEntryClick, component }: ContentProps) {
  const { state, dispatch } = useResume()
  return (
    <AccordionItem
      className="bg-card text-card-foreground rounded-xl border shadow-sm"
      value={blockId}
    >
      <AccordionTrigger className="px-6">
        <Stack className="text-xl">
          {icon}
          {title}
        </Stack>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-4 text-balance px-6">
        {state.blocksById[blockId].entryIds.length == 0 ? (
          <div>Add an entry to get started!</div>
        ) : (
          state.blocksById[blockId].entryIds.map((entryId) => (
            <div
              key={entryId}
              onClick={() => onEntryClick(blockId, entryId)}
              className="cursor-pointer"
            >
              <Draggable preview={entryId} />
            </div>
          ))
        )}

        <Stack justify="center">
          <Button
            onClick={() =>
              dispatch({
                type: 'entry/add',
                payload: { blockId, component },
              })
            }
            variant="outline"
          >
            Add Entry
          </Button>
          <AlertD
            trigger="Delete Block"
            title="Delete Block"
            description="Are you sure you want to delete this Block? All entries will be deleted and you can no longer recover this once deleted."
            onAction={() => dispatch({ type: 'block/remove', payload: { blockId } })}
            onActionTitle="Delete"
          ></AlertD>
        </Stack>
      </AccordionContent>
    </AccordionItem>
  )
}
