import Theme from '@/components/common/Theme'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
export default function Navigation() {
  return (
    <div className="mt-5">
      <Stack justify="between">
        <h2>ClearCV</h2>
        <Stack>
          <Button variant="outline">Start Building</Button>
          <Theme></Theme>
        </Stack>
      </Stack>
    </div>
  )
}
