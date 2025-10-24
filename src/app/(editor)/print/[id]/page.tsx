import { ResumeProvider } from '@/app/editor/resume-store'
import Preview from '@/app/preview/Preview'

export default function PrintPage() {
  return (
    <div className="bg-white w-[8.5in] h-[11in] mx-auto print:m-0">
      <ResumeProvider>
        <Preview />
      </ResumeProvider>
    </div>
  )
}
