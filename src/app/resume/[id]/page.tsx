import { notFound } from 'next/navigation'

export default function ResumePage({ params }: { params: { id: string } }) {
  const { id } = params

  // Example: fetch resume by ID
  // const resume = await getResumeById(id)

  //For now - need to update later
  if (!id) return notFound()

  return (
    <div>
      <h1>Resume ID: {id}</h1>
      <p>This is where the resume details go.</p>
    </div>
  )
}
