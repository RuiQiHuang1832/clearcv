'use client'
import { type AdditionalFieldId } from '@/app/editor/data/fields'
import {
  type BlockID,
  type Entry,
  type EntryID,
  type EntryType,
  type ResumeState,
  type TemplateId,
} from '@/app/editor/types'
import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const STORAGE_KEY = 'clearcv-state-v2'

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


// Simple unique ID generator
const makeId = (): string => crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)

const defaultBlockId = 'main'

const initialState: ResumeState = {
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
  templateId: 'basic',
}
// Reducer function to handle state changes
function reducer(state: ResumeState, action: Action): ResumeState {
  switch (action.type) {
    case 'block/add': {
      const id = action.payload.id ?? makeId() // generate if not provided
      if (state.blocksById[id]) return state // no-op if already exists
      return {
        ...state,
        blocksById: {
          ...state.blocksById,
          [id]: {
            id,
            component: action.payload.component,
            title: action.payload.title,
            entryIds: [],
          },
        },
        blockOrder: [...state.blockOrder, id],
      }
    }
    case 'block/remove': {
      const { blockId } = action.payload
      const block = state.blocksById[blockId]
      if (!block || blockId === 'main') return state

      // remove entries belonging to this block
      const newEntries = { ...state.entriesById }
      for (const eid of block.entryIds) delete newEntries[eid]
      // [keyToRemove, ...rest] = obj;
      // Then you can use rest which will be the original object without the keyToRemove
      const { [blockId]: _, ...restBlocks } = state.blocksById

      return {
        ...state,
        blocksById: restBlocks,
        entriesById: newEntries,
        blockOrder: state.blockOrder.filter((id) => id !== blockId),
        selectedEntryId:
          state.selectedEntryId && block.entryIds.includes(state.selectedEntryId)
            ? null
            : state.selectedEntryId,
      }
    }
    case 'entry/add': {
      const id = action.payload.entryId ?? makeId() // generate if not provided
      const { blockId, component } = action.payload
      const block = state.blocksById[blockId]
      if (state.entriesById[id]) return state // no-op if already exists
      return {
        ...state,
        blocksById: {
          ...state.blocksById,
          [blockId]: {
            ...block,
            entryIds: [...block.entryIds, id],
          },
        },
        entriesById: {
          ...state.entriesById,
          [id]: {
            id,
            blockId,
            type: component,
            data: {},
          },
        },
      }
    }
    case 'entry/select': {
      const { entryId, blockId } = action.payload

      return {
        ...state,
        selectedEntryId: entryId,
        selectedBlockId: blockId,
      }
    }
    case 'entry/remove': {
      const { blockId, entryId } = action.payload
      const block = state.blocksById[blockId]
      if (!block) return state

      // remove entries belonging to this block
      const { [entryId]: _, ...restEntries } = state.entriesById

      return {
        ...state,
        blocksById: {
          ...state.blocksById,
          [blockId]: {
            ...block,
            entryIds: block.entryIds.filter((id) => id !== action.payload.entryId),
          },
        },
        entriesById: restEntries,
        selectedEntryId: null,
        selectedBlockId: null,
      }
    }
    case 'entry/update': {
      const { entryId, changes } = action.payload
      return {
        ...state,
        entriesById: {
          ...state.entriesById,
          [entryId]: { ...state.entriesById[entryId], ...changes } as Entry,
        },
      }
    }
    case 'main/addField': {
      const { fieldId } = action.payload
      if (state.additionalFields?.includes(fieldId)) return state
      return {
        ...state,
        additionalFields: [...(state.additionalFields ?? []), fieldId],
      }
    }
    case 'main/removeField': {
      const { fieldId } = action.payload
      return {
        ...state,
        additionalFields: [...(state.additionalFields ?? []).filter((id) => id !== fieldId)],
      }
    }
    case 'template/set': {
      return { ...state, templateId: action.payload.templateId }
    }
    default:
      return state
  }
}
// Create context
const ResumeCtx = createContext<{ state: ResumeState; dispatch: React.Dispatch<Action> } | null>(
  null
)

// Provider component
export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (base) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as ResumeState) : base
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
