import { ResumeProvider } from '@/app/(editor)/editor/resume-store'
import Library from '@/app/(marketing)/templates/Library'
export default function TemplatesPage() {
  return (
    <div className="mt-5 mx-auto">
      <h1 className="text-[#6F839F]">Resume Templates</h1>
      <p className="max-w-xl mx-auto mt-4 text-muted-foreground">
        Create a standout resume with our professionally designed templates. Customize layouts, add
        your experience, and download in minutes to impress employers and land your next job.
      </p>
      <ResumeProvider>
        <Library />
      </ResumeProvider>
    </div>
  )
}
