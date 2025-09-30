'use client'
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Stack } from '@/components/ui/stack'
import Draggable from '@/app/editor/Draggable'
import { useState } from 'react'
interface ContentProps {
  item: number
  section: string
  content: string
  icon: React.ReactNode
  onSectionClick: () => void
}

export default function Section({ item, section, content, icon, onSectionClick }: ContentProps) {


  return (
    <AccordionItem
      className="bg-card text-card-foreground rounded-xl border shadow-sm"
      value={`item-${item}`}
    >
      <AccordionTrigger className="px-6">
        <Stack className="text-xl">
          {icon}
          {section}
        </Stack>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-4 text-balance px-6">
        <div onClick={onSectionClick} className="cursor-pointer">
          <Draggable preview={content} />
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}
