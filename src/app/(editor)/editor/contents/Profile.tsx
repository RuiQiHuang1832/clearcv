import { useEntryForm } from '@/app/editor/hooks/useEntryForm'
import { useResume } from '@/app/editor/resume-store'
import { type EntryOf } from '@/app/editor/types'
import Ckeditor from '@/components/common/Ckeditor'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function Profile({ children, entryId, onSubmit }: ContentProps) {
  const { state } = useResume()
  const entry = state.resumes[state.selectedResumeId].entriesById[entryId] as EntryOf<'Profile'>
  const { form, setForm, handleSubmit } = useEntryForm<'Profile'>(entry, onSubmit)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
        <CardDescription>Professional Profile</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <Stack className="w-full" gap={3}>
            <Label htmlFor="description">Description</Label>
            <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
              <Ckeditor
                placeholder="Describe yourself"
                value={form.description || ''}
                onChange={(value) => setForm({ ...form, description: value })}
              />
            </div>
          </Stack>
        </CardContent>
        <CardFooter>{children}</CardFooter>
      </form>
    </Card>
  )
}
