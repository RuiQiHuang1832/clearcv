import Ckeditor from '@/components/common/Ckeditor'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function Interests({ children }: ContentProps) {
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
            <Label htmlFor="interest">Interest</Label>
            <Input placeholder="Enter an interest / Hobby" id="interest" />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="description">Additional Information</Label>
            <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
              <Ckeditor placeholder="Describe this interest or hobby" />
            </div>
          </Stack>
        </Stack>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
