'use client'
import { ContentTitle } from '@/app/editor/ContentList'
import { useResume } from '@/app/editor/resume-store'
import { BlockID, EntryID, EntryOf, } from '@/app/editor/types'
import { Paper } from '@/app/preview/Paper'
import Basic from '@/app/templates/Basic'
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
  console.log(data)

  return (
    <Paper className="">
      <Basic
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
        blocks={blocks}
        data={data}
      />
    </Paper>
  )
}
