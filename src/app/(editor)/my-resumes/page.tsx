'use client'
import PreviewSkeleton from '@/app/skeleton/PreviewSkeleton'
import { IoMdMore } from 'react-icons/io'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Stack } from '@/components/ui/stack'
import dynamic from 'next/dynamic'

export default function UserResumes() {
  const Preview = dynamic(() => import('@/app/preview/Preview'), {
    ssr: false,
    loading: () => <PreviewSkeleton />,
  })

  return (
    <Stack
      className="mt-5 mx-auto container text-muted-foreground px-5 md:items-start"
      gap={10}
      direction="col"
      justify="center"
    >
      <h1 className="text-left text-[#6F839F]">My Resumes</h1>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
        <Stack
          justify="center"
          className="border-2  hover:border-[#6F839F]/50 border-dashed p-4 h-auto min-w-[300px] rounded cursor-pointer transition"
        >
          + New Resume
        </Stack>
        <Stack direction="col" gap={0} justify="start" align="start">
          <Stack
            justify="center"
            className="relative w-[300px] h-[400px] overflow-hidden rounded-md border border-white/20"
          >
            <div
              className="origin-top scale-[0.40] select-none pointer-events-none"
              style={{ width: '816px', height: '1056px' }} // <-- REQUIRED, keeps layout size
            >
              <Preview />
            </div>
          </Stack>
          <Stack direction="row" justify="between" align="center" className="w-full">
            <Stack direction="col" gap={0} justify="start" align="start" className="mt-1 text-sm">
              <div className="text-white">Resume No. 1</div>
              <div className="text-xs ">Edited 2 days ago</div>
            </Stack>
            <MenuIcon />
          </Stack>
        </Stack>
      </div>
    </Stack>
  )
}

function MenuIcon() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" aria-label="Open menu" className="size-7">
          <IoMdMore className="size-[1.2rem]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuLabel>Beta Features</DropdownMenuLabel>

        <DropdownMenuGroup>
          <DropdownMenuItem disabled>Edit Title</DropdownMenuItem>
          <DropdownMenuItem variant="destructive" disabled>
            Delete
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
