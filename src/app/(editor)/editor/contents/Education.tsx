import { useEntryForm } from '@/app/editor/hooks/useEntryForm'
import { useResume } from '@/app/editor/resume-store'
import { type EntryOf } from '@/app/editor/types'
import Ckeditor from '@/components/common/Ckeditor'
import { DatePicker } from '@/components/common/DatePicker'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'
export default function Education({ children, entryId, onSubmit }: ContentProps) {
  const { state } = useResume()
  const entry = state.resumes[state.selectedResumeId].entriesById[entryId] as EntryOf<'Education'>
  const { form, setForm, handleChange, updateField, handleSubmit } = useEntryForm<'Education'>(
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
              <Label htmlFor="title">Title</Label>
              <Input
                value={form.title || ''}
                onChange={handleChange}
                placeholder="Enter your title"
                id="title"
              />
            </Stack>

            <Stack className="w-full" gap={3}>
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                value={form.subtitle || ''}
                onChange={handleChange}
                placeholder="Enter your subtitle"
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
              <Stack className="w-fit" gap={3}>
                <Label htmlFor="location">Location</Label>
                <Input
                  value={form.location || ''}
                  onChange={handleChange}
                  placeholder="Enter your school location"
                  id="location"
                />
              </Stack>
            </Stack>

            <Stack className="w-full" gap={3}>
              <Label htmlFor="description">Description</Label>
              <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
                <Ckeditor
                  placeholder="Add details about your education"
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
