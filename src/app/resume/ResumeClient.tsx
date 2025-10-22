'use client'

import dynamic from 'next/dynamic'
import { ResumeProvider } from '@/app/editor/resume-store'
import EditorSkeleton from '@/app/skeleton/EditorSkeleton'
import PreviewSkeleton from '@/app/skeleton/PreviewSkeleton'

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
    <div className="grid grid-cols-[650px_2fr] h-screen px-4 max-w-[97rem] mx-auto ">
      <ResumeProvider>
        <aside className="mt-20 overflow-y-auto hide-scrollbar ">
          <Editor />
        </aside>
        <div className="mt-20 overflow-y-auto hide-scrollbar pt-0 p-8 ">
          <Preview />
        </div>
      </ResumeProvider>
    </div>
  )
}
