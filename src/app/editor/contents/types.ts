import { EntryID } from '@/app/editor/types'
export type ContentProps = {
  children?: React.ReactNode
  entryId: EntryID
}
export type Field = { label: string; id: string; placeholder: string; required: boolean }
