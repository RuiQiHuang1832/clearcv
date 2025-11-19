'use client'
import { type AdditionalFieldId } from '@/app/editor/data/fields'
import {
  type AppState,
  type BlockID,
  type Entry,
  type EntryID,
  type EntryType,
  type ResumeState,
  type TemplateId,
} from '@/app/editor/types'
import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const STORAGE_KEY = 'clearcv-state-v5'

type Action =
  | { type: 'block/add'; payload: { id?: BlockID; component: string; title: string } }
  | { type: 'block/remove'; payload: { blockId: BlockID } }
  | { type: 'block/select'; payload: { blockId: BlockID; entryId: EntryID } }
  | {
      type: 'entry/add'
      payload: { blockId: BlockID; entryId?: EntryID; component: EntryType }
    }
  | { type: 'entry/remove'; payload: { blockId: BlockID; entryId: EntryID } }
  | {
      type: 'entry/select'
      payload: {
        blockId: BlockID | null
        entryId: EntryID | null
        data?: Record<string, unknown>
      }
    }
  | { type: 'entry/update'; payload: { entryId: string; changes: Partial<Entry> } }
  | { type: 'main/addField'; payload: { fieldId: AdditionalFieldId } }
  | { type: 'main/removeField'; payload: { fieldId: AdditionalFieldId } }
  | { type: 'template/set'; payload: { templateId: TemplateId } }
  | { type: 'resume/setTitle'; payload: { title: string; resumeId: string } }
  | { type: 'resume/delete'; payload: { resumeId: string } }
  | { type: 'resume/add' }

// Simple unique ID generator
const makeId = (): string => crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)

const defaultBlockId = 'main'

const initialResumeState: ResumeState = {
  title: 'My Resume',
  blocksById: {
    main: {
      id: defaultBlockId,
      component: 'Main',
      title: 'Main',
      entryIds: [defaultBlockId],
    },
  },
  entriesById: {
    main: { id: defaultBlockId, blockId: defaultBlockId, type: 'Main', data: {} },
  },
  blockOrder: [defaultBlockId],
  selectedEntryId: null,
  selectedBlockId: null,
  additionalFields: [],
  templateId: 'Basic',
}
const initialResumeID = makeId()
const initialAppState: AppState = {
  resumes: {
    [initialResumeID]: initialResumeState,
  },
  selectedResumeId: initialResumeID,
  resumeList: [initialResumeID],
}

// Reducer function to handle state changes
function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'block/add': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]

      const id = action.payload.id ?? makeId()
      if (resume.blocksById[id]) return state

      const updatedResume = {
        ...resume,
        blocksById: {
          ...resume.blocksById,
          [id]: {
            id,
            component: action.payload.component,
            title: action.payload.title,
            entryIds: [],
          },
        },
        blockOrder: [...resume.blockOrder, id],
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }
    case 'block/remove': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const { blockId } = action.payload
      const block = resume.blocksById[blockId]
      if (!block || blockId === 'main') return state

      // remove entries belonging to this block
      const newEntries = { ...resume.entriesById }
      for (const eid of block.entryIds) delete newEntries[eid]

      const { [blockId]: _, ...restBlocks } = resume.blocksById

      const updatedResume = {
        ...resume,
        blocksById: restBlocks,
        entriesById: newEntries,
        blockOrder: resume.blockOrder.filter((id) => id !== blockId),
        selectedEntryId:
          resume.selectedEntryId && block.entryIds.includes(resume.selectedEntryId)
            ? null
            : resume.selectedEntryId,
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }

    case 'entry/add': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const id = action.payload.entryId ?? makeId()
      const { blockId, component } = action.payload
      const block = resume.blocksById[blockId]

      if (resume.entriesById[id]) return state

      const updatedResume = {
        ...resume,
        blocksById: {
          ...resume.blocksById,
          [blockId]: {
            ...block,
            entryIds: [...block.entryIds, id],
          },
        },
        entriesById: {
          ...resume.entriesById,
          [id]: {
            id,
            blockId,
            type: component,
            data: {},
          },
        },
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }

    case 'entry/select': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const { entryId, blockId } = action.payload

      const updatedResume = {
        ...resume,
        selectedEntryId: entryId,
        selectedBlockId: blockId,
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }

    case 'entry/remove': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const { blockId, entryId } = action.payload
      const block = resume.blocksById[blockId]
      if (!block) return state

      const { [entryId]: _, ...restEntries } = resume.entriesById

      const updatedResume = {
        ...resume,
        blocksById: {
          ...resume.blocksById,
          [blockId]: {
            ...block,
            entryIds: block.entryIds.filter((id) => id !== entryId),
          },
        },
        entriesById: restEntries,
        selectedEntryId: null,
        selectedBlockId: null,
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }
    case 'entry/update': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const { entryId, changes } = action.payload

      const updatedResume = {
        ...resume,
        entriesById: {
          ...resume.entriesById,
          [entryId]: {
            ...resume.entriesById[entryId],
            ...changes,
          } as Entry,
        },
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }

    case 'main/addField': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const { fieldId } = action.payload
      if (resume.additionalFields?.includes(fieldId)) return state

      const updatedResume = {
        ...resume,
        additionalFields: [...(resume.additionalFields ?? []), fieldId],
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }

    case 'main/removeField': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]
      const { fieldId } = action.payload

      const updatedResume = {
        ...resume,
        additionalFields: (resume.additionalFields ?? []).filter((id) => id !== fieldId),
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }

    case 'template/set': {
      const resumeId = state.selectedResumeId
      if (!resumeId) return state

      const resume = state.resumes[resumeId]

      const updatedResume = {
        ...resume,
        templateId: action.payload.templateId,
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }
    case 'resume/setTitle': {
      const { resumeId } = action.payload
      if (!resumeId) return state
      const resume = state.resumes[resumeId]

      const updatedResume = {
        ...resume,
        title: action.payload.title,
      }

      return {
        ...state,
        resumes: {
          ...state.resumes,
          [resumeId]: updatedResume,
        },
      }
    }
    case 'resume/delete': {
      const { resumeId } = action.payload

      // Remove from resumes
      const { [resumeId]: _, ...restResumes } = state.resumes

      // Remove from ordered list
      const newList = state.resumeList.filter((id) => id !== resumeId)

      // Determine the new selectedResumeId
      let newSelectedId = state.selectedResumeId

      if (state.selectedResumeId === resumeId) {
        // If there are still resumes left, pick the first one
        newSelectedId = newList.length > 0 ? newList[0] : null
      }

      return {
        ...state,
        resumes: restResumes,
        resumeList: newList,
        selectedResumeId: newSelectedId,
      }
    }
    case 'resume/add': {
      const id = makeId()
      return {
        ...state,
        resumes: {
          ...state.resumes,
          [id]: initialResumeState,
        },
        selectedResumeId: id,
        resumeList: [...state.resumeList, id],
      }
    }

    default:
      return state
  }
}
// Create context
const ResumeCtx = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null)

// Provider component
export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialAppState, (base) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as AppState) : base
    } catch {
      return base
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <ResumeCtx.Provider value={value}>{children}</ResumeCtx.Provider>
}

// Custom hook to use the resume context
export function useResume() {
  const ctx = useContext(ResumeCtx)
  if (!ctx) throw new Error('useResume must be used within <ResumeProvider>')
  return ctx
}

export function useSelectedResume() {
  const { state } = useResume()
  const id = state.selectedResumeId

  if (!id) {
    throw new Error('Fatal error. No resume selected')
  }

  const resume = state.resumes[id]
  if (!resume) {
    throw new Error('Selected resume does not exist')
  }

  return resume
}
