// Remove later
/* eslint-disable @typescript-eslint/no-empty-object-type */
export type BlockID = string
export type EntryID = string

export type Entry = BaseEntry & EntryData

export interface BaseEntry {
  id?: EntryID // optional because it will be generated if empty
  blockId: BlockID
  type: EntryType
}

export interface Block {
  id: BlockID
  component: string
  entryIds: EntryID[]
}

export interface ResumeState {
  blocksById: Record<BlockID, Block>
  entriesById: Record<EntryID, Entry> // stores all entries
  blockOrder: BlockID[] // overall order of blocks
  selectedEntryId?: EntryID | null // which entry is “open” in the editor
  selectedBlockId?: BlockID | null // which block is “open” in the editor
}

export type EntryData =
  | ({ type: 'Projects' } & {
      data: {
        title?: string
        subtitle?: string
        startDate?: string
        endDate?: string
        description?: string // HTML/markdown from CKEditor
      }
    })
  | ({ type: 'Main' } & {
      data: {
        fName?: string
        title?: string
        email?: string
        phone?: string
        location?: string
      }
    })
  | ({ type: '' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Education' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Experience' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Skills' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Courses' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Profile' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Awards' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Languages' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'Interests' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })
  | ({ type: 'References' } & {
      data: {}
      // Empty entry type for new blocks before an entry is added
    })

// ...other block types

// reusable type to get all entry types
export type EntryType = EntryData['type']
// reusable type to extract specific entry types
export type EntryOf<T extends EntryType> = Extract<Entry, { type: T }>
