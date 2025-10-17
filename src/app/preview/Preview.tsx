'use client'
import { ContentTitle } from '@/app/editor/ContentList'
import { useResume } from '@/app/editor/resume-store'
import { BlockID, EntryID, EntryOf } from '@/app/editor/types'
import { Paper } from '@/app/preview/Paper'
import Basic from '@/app/templates/Basic'
import { Stack } from '@/components/ui/stack'
import cloneDeep from 'lodash/cloneDeep'
import isEqual from 'lodash/isEqual'
import { useEffect, useRef, useState } from 'react'

export default function Preview() {
  const { state } = useResume()
  const main = state.entriesById['main']?.data as EntryOf<'Main'>['data']

  const blocks = state.blockOrder
    .filter((blockId) => state.blocksById[blockId].title !== 'Main')
    .map((blockId) => state.blocksById[blockId].title as ContentTitle)

  const entriesKeyed: Record<BlockID, EntryID[]>[] = state.blockOrder
    .filter((blockId) => state.blocksById[blockId].title !== 'Main')
    .map((blockId) => {
      return {
        [blockId]: state.blocksById[blockId].entryIds,
      }
    })
  const data = entriesKeyed.map((entry) => {
    return entry[Object.keys(entry)[0]].map((id) => {
      return state.entriesById[id]?.data
    })
  })

  const [additionalPageCount, setAdditionalPageCount] = useState(0)

  // Track nested content changes
  const [contentVersion, setContentVersion] = useState(0)
  const prevDataRef = useRef(cloneDeep(data))
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const containerHeight = el?.getBoundingClientRect().height
    const secondPage = candidateRef.current
    if (!secondPage) return
    const candidateHeight = secondPage?.getBoundingClientRect().height
    const next = data
    if (containerHeight + candidateHeight < 935 && !isEqual(prevDataRef.current, next)) {
      // console.log('HITTING')
      prevDataRef.current = cloneDeep(next)
      setContentVersion((v) => v + 1)
    }
  }, [data])

  // --- Simple spill-and-fill pagination (2 pages) ---
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [splitIndex, setSplitIndex] = useState<number>(blocks.length)

  // Reset split when content structure changes
  useEffect(() => {
    setSplitIndex(blocks.length)
  }, [blocks.length, contentVersion])

  // After render, if page 1 overflows, move one section to page 2; repeat until it fits
  useEffect(() => {
    const firstPage = containerRef.current
    if (!firstPage) return
    const fits = firstPage.scrollHeight <= 949

    if (!fits && splitIndex > 1) {
      // Defer to next frame to avoid layout thrash
      requestAnimationFrame(() => setSplitIndex((n) => Math.max(1, n - 1)))
    }
  })

  const firstPageBlocks = blocks.slice(0, splitIndex)
  const firstPageData = data.slice(0, splitIndex)
  const restBlocks = blocks.slice(splitIndex)
  const restData = data.slice(splitIndex)

  const candidateRef = useRef<HTMLDivElement | null>(null)

  return (
    <Stack direction="col" align="center" className="w-full" gap={10}>
      <Paper>
        <div ref={containerRef} className="h-full">
          <Basic
            firstPage={true}
            additionalFields={state.additionalFields}
            name={main.name}
            title={main.title}
            email={main.email}
            phone={main.phone}
            location={main.location}
            website={main.website}
            linkedin={main.linkedin}
            visaStatus={main.visaStatus}
            maritalStatus={main.maritalStatus}
            portfolio={main.portfolio}
            twitter={main.twitter}
            blog={main.blog}
            github={main.github}
            blocks={firstPageBlocks}
            data={firstPageData}
          />
        </div>
      </Paper>
      {restBlocks.length > 0 && (
        <Paper>
          <Basic blocks={restBlocks} data={restData} firstSectionRef={candidateRef} />
        </Paper>
      )}
    </Stack>
  )
}
