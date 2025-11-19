'use client'
import Draggable from '@/app/editor/Draggable'
import { useResume } from '@/app/editor/resume-store'
import AlertD from '@/components/common/AlertDialog'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import { type BlockID, type EntryID, type EntryType } from './types'

interface ContentProps {
  blockId: string
  title: string
  icon: React.ReactNode
  onEntryClick: (blockId: BlockID, entryId: EntryID) => void
  component: EntryType
}

export default function Block({ blockId, title, icon, onEntryClick, component }: ContentProps) {
  const { state, dispatch } = useResume()

  function renderEntries(entryId: EntryID) {
    const entry = state.resumes[state.selectedResumeId].entriesById[entryId]
    if (!entry) return null
    switch (entry.type) {
      case 'Profile':
        return (
          <Draggable
            isDescription={true}
            title={
              new DOMParser().parseFromString(entry.data.description ?? '', 'text/html').body
                .textContent
            }
          />
        )
      case 'Experience':
        return <Draggable title={entry.data.title} subtitle={entry.data.employer} />
      case 'Projects':
      case 'Education':
        return <Draggable title={entry.data.title} subtitle={entry.data.subtitle} />
      case 'Skills':
        return <Draggable title={entry.data.skill} />

      default:
        return null
    }
  }

  return (
    <AccordionItem
      className="bg-card text-card-foreground rounded-xl border shadow-sm hover:shadow-[0_8px_16px_rgba(0,0,0,0.1)] transition-shadow duration-200"
      value={blockId}
    >
      <AccordionTrigger className="p-6">
        <Stack className="text-xl font-bold">
          {icon}
          {title}
        </Stack>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col text-balance px-6 pb-0  divide-y divide-border">
        {state.resumes[state.selectedResumeId].blocksById[blockId].entryIds.length == 0 ? (
          <div className="border-0">Add an entry to get started!</div>
        ) : (
          state.resumes[state.selectedResumeId].blocksById[blockId].entryIds.map((entryId) => (
            <div
              key={entryId}
              onClick={() => onEntryClick(blockId, entryId)}
              className="hover:bg-accent cursor-pointer first:pt-5  py-5"
            >
              {renderEntries(entryId)}
            </div>
          ))
        )}

        <Stack justify="center" className="p-6">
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
