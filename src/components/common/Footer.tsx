import { Stack } from '@/components/ui/stack'
export default function Footer() {
  return (
    <footer className="">
      <Stack className="p-6  mt-10 text-sm justify-center sm:justify-between sm:items-center gap-4">
        <p className="text-muted-foreground text-sm">© 2025 ClearCV. All rights reserved.</p>
        <p className="text-muted-foreground text-sm">Minimal design. Maximum clarity. ✍️</p>
      </Stack>
    </footer>
  )
}
