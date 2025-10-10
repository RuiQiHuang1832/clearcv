'use client'
import { useResume } from '@/app/editor/resume-store'
import { EntryOf, EntryType } from '@/app/editor/types'
import { Paper } from '@/app/preview/Paper'
import Basic from '@/app/templates/Basic'
export default function Preview() {
  const { state } = useResume()
  const main = state.entriesById['main']?.data as EntryOf<'Main'>['data']
  const blocks = state.blockOrder
    .filter((blockId) => state.blocksById[blockId].component !== 'Main')
    .map((blockId) => state.blocksById[blockId].component as EntryType)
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
      />
    </Paper>
  )
}
