import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button, buttonVariants } from '@/components/ui/button';

interface AlertDProps {
  btnVariant?: React.ComponentProps<typeof Button>['variant']
  trigger: string
  title: string
  description: string
  onAction?: () => void
  onActionTitle?: string
}

export default function AlertD({ btnVariant, trigger, title, description, onAction, onActionTitle }: AlertDProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={btnVariant}>{trigger}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction className={buttonVariants({variant: btnVariant})}  onClick={onAction}>{onActionTitle}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
