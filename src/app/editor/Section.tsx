'use client'
import Draggable from '@/app/editor/Draggable'
import { useResume } from '@/app/editor/resume-store'
import AlertD from '@/components/common/AlertDialog'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import { EntryID, SectionID } from './types'
interface ContentProps {
  sectionId: string
  title: string
  icon: React.ReactNode
  onEntryClick: (sectionId: SectionID, entryId: EntryID) => void
}

export default function Section({ sectionId, title, icon, onEntryClick }: ContentProps) {
  const { state, dispatch } = useResume()
  return (
    <AccordionItem
      className="bg-card text-card-foreground rounded-xl border shadow-sm"
      value={sectionId}
    >
      <AccordionTrigger className="px-6">
        <Stack className="text-xl">
          {icon}
          {title}
        </Stack>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-4 text-balance px-6">
        {state.sectionsById[sectionId].entryIds.length == 0 ? (
          <div>Add an entry to get started!</div>
        ) : (
          state.sectionsById[sectionId].entryIds.map((entryId) => (
            <div
              key={entryId}
              onClick={() => onEntryClick(sectionId, entryId)}
              className="cursor-pointer"
            >
              <Draggable preview={entryId} />
            </div>
          ))
        )}

        <Stack justify="center">
          <Button
            onClick={() => dispatch({ type: 'entry/add', payload: { sectionId, data: {} } })}
            variant="outline"
          >
            Add Entry
          </Button>
          <AlertD
            trigger="Delete Block"
            title="Delete Block"
            description="Are you sure you want to delete this Block? All entries will be deleted and you can no longer recover this once deleted."
            onAction={() => dispatch({ type: 'section/remove', payload: { sectionId: sectionId } })}
            onActionTitle="Delete"
          ></AlertD>
        </Stack>
      </AccordionContent>
    </AccordionItem>
  )
}
