import { Stack } from '@/components/ui/stack'
export default function UserResumes() {
  return (
    <Stack className="mt-5 mx-auto container" gap={10} direction="col" align="start">
      <h1 className="text-left text-[#6F839F]">My Resumes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 ">
        <Stack
          justify="center"
          className="border border-dashed p-4 h-[500px] w-[350px] rounded cursor-pointer transition"
        >
          + New Resume
        </Stack>
        <Stack direction="col">
          <Stack className="border flex-1 w-full" justify="center">
            <div>Content</div>
          </Stack>
          <div>Resume No. 1</div>
        </Stack>
      </div>
    </Stack>
  )
}
