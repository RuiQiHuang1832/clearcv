import Theme from '@/components/common/Theme'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import Image from 'next/image'
import Link from 'next/link'
export default function Navigation() {
  return (
    <div className="mt-5">
      <Stack justify="between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/brand.svg" alt="ClearCV" width={32} height={32} className=" dark:invert" />
          <h3 className="pb-0">ClearCV</h3>
        </Link>
        <Stack>
          <Link href="/resume/1">
            <Button size="lg">Start Building</Button>
          </Link>
          <Theme></Theme>
        </Stack>
      </Stack>
    </div>
  )
}
