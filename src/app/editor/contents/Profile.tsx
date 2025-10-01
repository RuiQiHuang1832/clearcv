import Ckeditor from '@/components/common/Ckeditor'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { IoMdTrash } from 'react-icons/io'
export default function Profile() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
        <CardDescription>Professional Profile</CardDescription>
        <CardAction>
          <Button variant="outline" size="icon">
            <IoMdTrash />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="bg-muted px-4 pt-2  rounded-xl">
          <Ckeditor />
        </div>
      </CardContent>
    </Card>
  )
}
