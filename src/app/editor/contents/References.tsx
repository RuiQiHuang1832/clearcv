import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { type ContentProps } from './types'

export default function References({ children }: ContentProps) {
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
            <Label htmlFor="name">Name</Label>
            <Input placeholder="Enter name" id="name" />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Stack className="flex-1" direction="col" align="start" gap={3}>
              <Label htmlFor="title">Job Title</Label>
              <Input placeholder="Enter job title" id="title" />
            </Stack>
            <Stack className="flex-1" direction="col" align="start" gap={3}>
              <Label htmlFor="organization">Organization</Label>
              <Input placeholder="Enter organization" id="organization" />
            </Stack>
          </Stack>
          <Stack className="w-full" gap={3}>
            <Stack className="flex-1" direction="col" align="start" gap={3}>
              <Label htmlFor="email">Email</Label>
              <Input placeholder="Enter email" id="email" />
            </Stack>
            <Stack className="flex-1" direction="col" align="start" gap={3}>
              <Label htmlFor="phone">Phone</Label>
              <Input placeholder="Enter phone number" id="phone" />
            </Stack>
          </Stack>
        </Stack>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
