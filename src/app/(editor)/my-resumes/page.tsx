'use client'
import { useResume } from '@/app/(editor)/editor/resume-store'
import PreviewSkeleton from '@/app/skeleton/PreviewSkeleton'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Stack } from '@/components/ui/stack'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useState } from 'react'
import { IoMdMore } from 'react-icons/io'
import { RiArrowRightSFill } from 'react-icons/ri'
import { toast } from 'sonner'
export default function UserResumes() {
  const Preview = dynamic(() => import('@/app/preview/Preview'), {
    ssr: false,
    loading: () => <PreviewSkeleton />,
  })
  const { state, dispatch } = useResume()
  const MAX = 3
  const createNewResume = () => {
    if (Object.keys(state.resumes).length < MAX) {
      // Logic to create a new resume
      dispatch({ type: 'resume/add' })
    } else {
      toast.warning(`Resume limit reached (${MAX})`, {
        description: 'You have reached the maximum number of resumes allowed.',
        position: 'top-center',
      })
    }
  }
  const handleSetTitle = (title: string, resumeId: string) => {
    dispatch({ type: 'resume/setTitle', payload: { title, resumeId } })
  }
  const handleDeleteResume = (id: string) => {
    // Logic to delete the resume
    dispatch({ type: 'resume/delete', payload: { resumeId: id } })
    toast.success('Resume deleted successfully!', { position: 'top-center' })
  }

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
          className="border-2 bg-background  border-dashed p-4 h-auto min-w-[300px] rounded transition"
        >
          <Button variant="outline" className="size-full" onClick={createNewResume}>
            + Create New Resume
          </Button>
        </Stack>
        {state.resumeList.map((id) => {
          const resumeItem = state.resumes[id]
          return (
            <Stack key={id} direction="col" gap={0} justify="start" align="start">
              <Link href="/resume/1">
                <Stack
                  justify="center"
                  className="relative w-[300px] h-[400px] overflow-hidden rounded-md border border-white/20 cursor-pointer"
                >
                  <Stack
                    justify="center"
                    align="center"
                    gap={1}
                    className="absolute inset-0 z-50 bg-white/80
                opacity-0 transition-opacity duration-200 hover:opacity-100 text-background"
                  >
                    VIEW RESUME
                    <RiArrowRightSFill className="size-5" />
                  </Stack>
                  <div
                    className="origin-top scale-[0.40] select-none pointer-events-none"
                    style={{ width: '816px', height: '1056px' }} // <-- REQUIRED, keeps layout size
                  >
                    <Preview />
                  </div>
                </Stack>
              </Link>
              <Stack direction="row" justify="between" align="center" className="w-full">
                <Stack
                  direction="col"
                  gap={0}
                  justify="start"
                  align="start"
                  className="mt-1 text-sm"
                >
                  <div className="text-white">{resumeItem.title || 'Untitled Resume'}</div>
                  <div className="text-xs ">Edited 2 days ago</div>
                </Stack>
                <MenuIcon
                  setTitleProp={handleSetTitle}
                  onDeleteResume={handleDeleteResume}
                  id={id}
                  currentTitle={resumeItem.title || 'Untitled Resume'}
                />
              </Stack>
            </Stack>
          )
        })}
      </div>
    </Stack>
  )
}

interface MenuIconProps {
  setTitleProp: (title: string, id: string) => void
  onDeleteResume: (id: string) => void
  currentTitle: string
  id: string
}

function MenuIcon({ setTitleProp, onDeleteResume, currentTitle, id }: MenuIconProps) {
  const [showDialog, setShowDialog] = useState(false)
  const [title, setTitleState] = useState(currentTitle)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" aria-label="Open menu" className="size-7">
            <IoMdMore className="size-[1.2rem]" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => setShowDialog(true)}>Edit Title</DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={() => setShowDeleteDialog(true)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-[350px]">
          <DialogHeader>
            <DialogTitle>Edit Resume Title</DialogTitle>
            <DialogDescription>You can rename your resume here.</DialogDescription>
          </DialogHeader>

          <Stack>
            <Input
              onChange={(e) => setTitleState(e.target.value)}
              id="title"
              name="title"
              autoFocus
              value={title}
              placeholder={'Enter resume title'}
            />
          </Stack>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={title.trim().length === 0}
              onClick={() => {
                setTitleProp(title, id)
                setShowDialog(false)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-[350px]">
          <DialogHeader>
            <DialogTitle>Delete Resume?</DialogTitle>
            <DialogDescription>This action can’t be undone.</DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>

            <Button
              variant="destructive"
              onClick={() => {
                // add delete logic here later
                onDeleteResume(id)
                setShowDeleteDialog(false)
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
