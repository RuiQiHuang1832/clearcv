import { useEntryForm } from '@/app/editor/hooks/useEntryForm'
import { useResume } from '@/app/editor/resume-store'
import { type EntryOf } from '@/app/editor/types'
import Ckeditor from '@/components/common/Ckeditor'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function Skills({ children, entryId, onSubmit }: ContentProps) {
  const { state } = useResume()
  const entry = state.resumes[state.selectedResumeId].entriesById[entryId] as EntryOf<'Skills'>
  const { form, setForm, handleChange, handleSubmit } = useEntryForm<'Skills'>(entry, onSubmit)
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
              <Label htmlFor="skill">Skill</Label>
              <Input
                value={form.skill || ''}
                onChange={handleChange}
                placeholder="Enter a skill"
                id="skill"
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
