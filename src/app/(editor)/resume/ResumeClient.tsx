'use client'

import { ResumeProvider } from '@/app/editor/resume-store'
import EditorSkeleton from '@/app/skeleton/EditorSkeleton'
import PreviewSkeleton from '@/app/skeleton/PreviewSkeleton'
import { Button } from '@/components/ui/button'
import { Stack } from '@/components/ui/stack'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { toast } from 'sonner'
const Editor = dynamic(() => import('@/app/editor/Editor'), {
  ssr: false,
  loading: () => <EditorSkeleton />,
})

const Preview = dynamic(() => import('@/app/preview/Preview'), {
  ssr: false,
  loading: () => <PreviewSkeleton />,
})

export default function ResumeClient() {
  const handleNewResume = () => {
    toast.warning('Resume limit reached (1)', {
      description: 'Please delete your current resume to create a new one.',
      position: 'top-center',
    })
  }
  async function handleDownload() {
    const res = await fetch('/api/pdf?id=1')

    if (!res.ok) {
      alert('Failed to generate PDF')
      return
    }
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ClearCV.pdf'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Stack direction="col" className="h-screen w-full" gap={6}>
      {/* Navbar */}
      <Stack justify="between" align="center" className="px-10 w-full py-5  border-b">
        <Stack className="flex items-center" gap={6}>
          <Link href="/" className="pe-5">
            <div className="font-semibold text-lg">ClearCV</div>
          </Link>
          <Link href="/templates" className="text-sm text-muted-foreground hover:text-foreground">
            Templates
          </Link>
          <Link href="/my-resumes" className="text-sm text-muted-foreground hover:text-foreground">
            My Resumes
          </Link>
        </Stack>

        <Stack className="flex items-center gap-3">
          <Button onClick={handleNewResume} variant="outline">
            New Resume
          </Button>
          <Button onClick={handleDownload}>Download</Button>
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
