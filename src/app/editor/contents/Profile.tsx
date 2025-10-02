import Ckeditor from '@/components/common/Ckeditor'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { type ContentProps } from './types'
import { CardFooter } from '@/components/ui/card'

export default function Profile({ children }: ContentProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
        <CardDescription>Professional Profile</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="bg-muted px-4 pt-2  rounded-xl">
          <Ckeditor />
        </div>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
