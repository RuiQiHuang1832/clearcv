import Editor from '@/app/editor/Editor'
import Preview from '@/app/preview/Preview'
import { notFound } from 'next/navigation'
import { ResumeProvider } from '@/app/editor/resume-store'
export default async function ResumePage({ params }: { params: { id: string } }) {
  const { id } = await params

  // Example: fetch resume by ID
  // const resume = await getResumeById(id)

  //For now - need to update later
  if (!id) return notFound()

  return (
    <div className="grid grid-cols-[650px_2fr] h-screen px-4 max-w-[97rem] mx-auto ">
      <div className="mt-20 overflow-y-auto hide-scrollbar ">
        <ResumeProvider>
          <Editor />
        </ResumeProvider>
      </div>
      <div className="overflow-y-auto hide-scrollbar">
        <Preview />
      </div>
    </div>
  )
}
