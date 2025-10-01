import { contents } from '@/app/editor/ContentList'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Stack } from '@/components/ui/stack'

interface AddContentBtnProps {
  onClick: (content: string) => void
}

export function AddContentBtn({ onClick }: AddContentBtnProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Add Content</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[calc(100%-3rem)] 2xl:max-w-[1500px]">
        <DialogHeader>
          <DialogTitle>Add Content</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-[1fr]">
          {contents.map((content) => (
            <Card
              onClick={() => onClick(content.component)}
              className="gap-3 w-full cursor-pointer hover:bg-accent hover:text-accent-foreground"
              key={content.title}
            >
              <CardHeader>
                <CardTitle className="">
                  <Stack gap={2} className="">
                    {content.icon}
                    {content.title}
                  </Stack>
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  {content.info}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
