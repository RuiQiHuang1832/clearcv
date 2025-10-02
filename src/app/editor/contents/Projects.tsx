import Ckeditor from '@/components/common/Ckeditor'
import { DatePicker } from '@/components/common/DatePicker'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { CardFooter } from '@/components/ui/card'
import { type ContentProps } from './types'

export default function Projects({ children }: ContentProps) {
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
            <Input placeholder="Enter your project title" id="title" />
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
