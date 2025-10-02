import Ckeditor from '@/components/common/Ckeditor'
import { DatePicker } from '@/components/common/DatePicker'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function Experience({children}: ContentProps) {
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
            <Label htmlFor="title">Job Title</Label>
            <Input placeholder="Enter your job title" id="title" />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="employer">Employer</Label>
            <Input placeholder="Enter your employer's name" id="employer" />
          </Stack>

          <Stack className="w-full">
            <DatePicker label="Start Date" />
            <DatePicker label="End Date" />
            <Stack className="w-fit" gap={3}>
              <Label htmlFor="location">Location</Label>
              <Input placeholder="Enter your job location" id="location" />
            </Stack>
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="description">Description</Label>
            <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
              <Ckeditor placeholder="Describe your role and achievements" />
            </div>
          </Stack>
        </Stack>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
