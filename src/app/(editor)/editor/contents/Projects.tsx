import { useResume } from '@/app/editor/resume-store'
import { type EntryOf } from '@/app/editor/types'
import Ckeditor from '@/components/common/Ckeditor'
import { DatePicker } from '@/components/common/DatePicker'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'
import { useEntryForm } from '@/app/editor/hooks/useEntryForm'

export default function Projects({ children, entryId, onSubmit }: ContentProps) {
  const { state } = useResume()
  const entry = state.resumes[state.selectedResumeId].entriesById[entryId] as EntryOf<'Projects'>
  const { form, setForm, handleChange, updateField, handleSubmit } = useEntryForm<'Projects'>(
    entry,
    onSubmit
  )

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <Stack gap={5} direction="col">
            <Stack className="w-full" gap={3}>
              <Label htmlFor="title">Project Title</Label>
              <Input
                value={form.title || ''}
                onChange={handleChange}
                placeholder="Enter your project title"
                id="title"
              />
            </Stack>

            <Stack className="w-full" gap={3}>
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                value={form.subtitle || ''}
                onChange={handleChange}
                placeholder="Enter your project's subtitle"
                id="subtitle"
              />
            </Stack>

            <Stack className="w-full ">
              <DatePicker
                value={form.startDate ? new Date(form.startDate) : undefined}
                onChange={(date) => updateField('startDate', date)}
                label="Start Date"
              />
              <DatePicker
                value={form.endDate ? new Date(form.endDate) : undefined}
                onChange={(date) => updateField('endDate', date)}
                label="End Date"
              />
            </Stack>

            <Stack className="w-full" gap={3}>
              <Label htmlFor="description">Description</Label>
              <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
                <Ckeditor
                  placeholder="Describe your project"
                  value={form.description || ''}
                  onChange={(value) => setForm({ ...form, description: value })}
                />
              </div>
            </Stack>
          </Stack>
        </CardContent>
        <CardFooter>{children}</CardFooter>
      </form>
    </Card>
  )
}
