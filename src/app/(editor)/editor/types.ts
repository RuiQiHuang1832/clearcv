import { type AdditionalFieldId } from '@/app/editor/data/fields'
// Remove later
/* eslint-disable @typescript-eslint/no-empty-object-type */
export type BlockID = string
export type EntryID = string

export type Entry = BaseEntry & EntryData
export type TemplateId = 'Basic' | 'Classic' | 'Modern' | 'Professional' | 'Minimalist' | 'Creative'

export interface AppState {
  resumes: Record<string, ResumeState>
  selectedResumeId: string | null
  resumeList: string[]
}

export interface BaseEntry {
  id?: EntryID // optional because it will be generated if empty
  blockId: BlockID
  type: EntryType
}

export interface Block {
  id: BlockID
  component: string
  title: string
  entryIds: EntryID[]
}

export interface ResumeState {
  title: string
  blocksById: Record<BlockID, Block>
  entriesById: Record<EntryID, Entry> // stores all entries
  blockOrder: BlockID[] // overall order of blocks
  selectedEntryId?: EntryID | null // which entry is “open” in the editor
  selectedBlockId?: BlockID | null // which block is “open” in the editor
  additionalFields?: AdditionalFieldId[] | undefined // list of additional fields added by user
  templateId: TemplateId
}

export type EntryData =
  | ({ type: 'Profile' } & {
      data: {
        description?: string
      }
    })
  | ({ type: 'Projects' } & {
      data: {
        title?: string
        subtitle?: string
        startDate?: Date | undefined
        endDate?: Date | undefined
        description?: string
      }
    })
  | ({ type: 'Main' } & {
      data: {
        name?: string
        title?: string
        email?: string
        phone?: string
        location?: string
        website?: string
        linkedin?: string
        visaStatus?: string
        maritalStatus?: string
        portfolio?: string
        twitter?: string
        blog?: string
        github?: string
      }
    })
  | ({ type: '' } & {
      data: {}
    })
  | ({ type: 'Education' } & {
      data: {
        title?: string
        subtitle?: string
        startDate?: Date | undefined
        endDate?: Date | undefined
        location?: string
        description?: string
      }
    })
  | ({ type: 'Experience' } & {
      data: {
        title?: string
        employer?: string
        startDate?: Date | undefined
        endDate?: Date | undefined
        location?: string
        description?: string
      }
    })
  | ({ type: 'Skills' } & {
      data: {
        skill?: string
        description?: string
      }
    })
  | ({ type: 'Courses' } & {
      data: {}
    })
  | ({ type: 'Awards' } & {
      data: {}
    })
  | ({ type: 'Languages' } & {
      data: {}
    })
  | ({ type: 'Interests' } & {
      data: {}
    })
  | ({ type: 'References' } & {
      data: {}
    })

// ...other block types

// reusable type to get all entry types
export type EntryType = EntryData['type']
// reusable type to extract specific entry types
export type EntryOf<T extends EntryType> = Extract<Entry, { type: T }>
