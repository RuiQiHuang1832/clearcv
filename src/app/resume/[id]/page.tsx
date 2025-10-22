import ResumeClient from '@/app/resume/ResumeClient'
import { notFound } from 'next/navigation'
export default async function ResumePage({ params }: { params: { id: string } }) {
  const { id } = await params
  // Lazy-load to show skeletons until the client bundles are ready

  // Example: fetch resume by ID
  // const resume = await getResumeById(id)

  //For now - need to update later
  if (!id) return notFound()

  return <ResumeClient />
}
