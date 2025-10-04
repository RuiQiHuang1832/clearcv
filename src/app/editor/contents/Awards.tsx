import Ckeditor from '@/components/common/Ckeditor'
import { DatePicker } from '@/components/common/DatePicker'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function Awards({ children }: ContentProps) {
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
            <Label htmlFor="title">Award Title</Label>
            <Input placeholder="Enter your award title" id="title" />
          </Stack>
          <Stack className="w-full" gap={3}>
            <Stack align="start" direction="col" gap={3} className="flex-3">
              <Label htmlFor="sub">Issuer</Label>
              <Input placeholder="Enter the award issuer" id="sub" />
            </Stack>
            <DatePicker label="Date issued" />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="description">Description</Label>
            <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
              <Ckeditor placeholder="Describe your award" />
            </div>
          </Stack>
        </Stack>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
