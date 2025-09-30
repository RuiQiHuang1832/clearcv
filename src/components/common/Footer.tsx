import { Separator } from '@/components/ui/separator'
import { Stack } from '@/components/ui/stack'
import Link from 'next/link'
export default function Footer() {
  return (
    <footer>
      <Stack className="p-6 mt-10 text-sm justify-center sm:justify-between sm:items-center gap-4">
        <p className="text-muted-foreground text-sm">© 2025 ClearCV. All rights reserved.</p>
        <Stack className="h-4">
          <Link href="/pricing" className="text-muted-foreground text-sm">
            Pricing
          </Link>
          <Separator orientation="vertical" />

          <Link href="/contact" className="text-muted-foreground text-sm">
            Contact
          </Link>
          <Separator orientation="vertical" />

          <Link href="/about" className="text-muted-foreground text-sm">
            About
          </Link>
        </Stack>
      </Stack>
    </footer>
  )
}
