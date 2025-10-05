import { useResume } from '@/app/editor/resume-store'
import { type Entry, type EntryOf } from '@/app/editor/types'
import Ckeditor from '@/components/common/Ckeditor'
import { DatePicker } from '@/components/common/DatePicker'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function Projects({ children, entryId }: ContentProps) {

  const { state, dispatch } = useResume()
  const update = (changes: Partial<Entry>) =>
    dispatch({ type: 'entry/update', payload: { entryId, changes } })

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Stack gap={5} direction="col">
          <Stack className="w-full" gap={3}>
            <Label htmlFor="title">Project Title</Label>
            <Input
              value={(state.entriesById[entryId] as EntryOf<'Projects'>).data.title || ''}
              onChange={(e) => update({ data: { title: e.target.value } })}
              placeholder="Enter your project title"
              id="title"
            />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="sub">Subtitle</Label>
            <Input placeholder="Enter your project's subtitle" id="sub" />
          </Stack>

          <Stack className="w-full ">
            <DatePicker label="Start Date" />
            <DatePicker label="End Date" />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="description">Description</Label>
            <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
              <Ckeditor placeholder="Describe your project" />
            </div>
          </Stack>
        </Stack>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
