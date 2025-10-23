'use client'

import { ResumeProvider } from '@/app/editor/resume-store'
import EditorSkeleton from '@/app/skeleton/EditorSkeleton'
import PreviewSkeleton from '@/app/skeleton/PreviewSkeleton'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import dynamic from 'next/dynamic'
import Link from 'next/link'
const Editor = dynamic(() => import('@/app/editor/Editor'), {
  ssr: false,
  loading: () => <EditorSkeleton />,
})

const Preview = dynamic(() => import('@/app/preview/Preview'), {
  ssr: false,
  loading: () => <PreviewSkeleton />,
})

export default function ResumeClient() {
  return (
    <Stack direction="col" className="h-screen w-full">
      {/* Navbar */}
      <Stack justify="between" align="center" className="px-10 w-full py-5  border-b">
        <Stack className="flex items-center" gap={6}>
          <Link href="/" className="pe-5">
            <div className="font-semibold text-lg">ClearCV</div>
          </Link>
          <Link href="/templates" className="text-sm text-muted-foreground hover:text-foreground">Templates</Link>
          <Link href="/my-resumes" className="text-sm text-muted-foreground hover:text-foreground">My Resumes</Link>
        </Stack>

        <Stack className="flex items-center gap-3">
          <Button variant="outline">New Resume</Button>
          <Button>Download</Button>
        </Stack>
      </Stack>

      {/* Main area */}
      <div className="grid grid-cols-[650px_2fr] px-4 max-w-[97rem] mx-auto w-full overflow-hidden">
        <ResumeProvider>
          <aside className="overflow-y-auto hide-scrollbar">
            <Editor />
          </aside>
          <div className="overflow-y-auto hide-scrollbar p-8 pt-0">
            <Preview />
          </div>
        </ResumeProvider>
      </div>
    </Stack>
  )
}
