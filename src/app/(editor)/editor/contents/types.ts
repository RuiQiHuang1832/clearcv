import { EntryID } from '@/app/editor/types'
import { Entry } from '@/app/editor/types'
export type ContentProps = {
  children?: React.ReactNode
  entryId: EntryID
  onSubmit: (e: Entry) => void
}
export type Field = { label: string; id: string; placeholder: string; required: boolean }
