import Ckeditor from '@/components/common/Ckeditor'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { IoMdTrash } from 'react-icons/io'
export default function Skills() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
        <CardAction>
          <Button variant="outline" size="icon">
            <IoMdTrash />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Stack gap={5} direction="col">
          <Stack className="w-full" gap={3}>
            <Label htmlFor="skill">Skill</Label>
            <Input placeholder="Enter a skill" id="skill" />
          </Stack>

          <Stack className="w-full" gap={3}>
            <Label htmlFor="description">Description</Label>
            <div id="description" className="bg-muted px-4 pt-2 rounded-xl w-full">
              <Ckeditor placeholder="Describe this skill" />
            </div>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}
