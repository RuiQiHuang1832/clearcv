import Theme from '@/components/common/Theme'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import Link from 'next/link'
export default function Navigation() {
  return (
    <div className="mt-5">
      <Stack justify="between">
        <Link href="/">
          <h2 className="pb-0">ClearCV</h2>
        </Link>
        <Stack >
          <Link href="/resume/1">
            <Button size="lg">Start Building</Button>
          </Link>
          <Theme></Theme>
        </Stack>
      </Stack>
    </div>
  )
}
