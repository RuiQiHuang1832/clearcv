'use client'
import { EntryID, ResumeState, SectionID } from '@/app/editor/types'
import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const STORAGE_KEY = 'clearcv-state-v1'

type Action =
  | { type: 'section/add'; payload: { id?: SectionID; component: string } }
  | { type: 'section/remove'; payload: { sectionId: SectionID } }
  | { type: 'section/select'; payload: { sectionId: SectionID; entryId: EntryID } }
  | {
      type: 'entry/add'
      payload: { sectionId: SectionID; entryId?: EntryID; data: Record<string, unknown> }
    }
  | {
      type: 'entry/select'
      payload: {
        sectionId: SectionID | null
        entryId: EntryID | null
        data?: Record<string, unknown>
      }
    }
  | { type: 'entry/remove'; payload: { sectionId: SectionID; entryId: EntryID } }

// Simple unique ID generator
const makeId = (): string => crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)

const defaultSectionId = 'main'

const initialState: ResumeState = {
  sectionsById: {
    main: {
      id: defaultSectionId,
      component: 'Main',
      entryIds: [defaultSectionId],
    },
  },
  entriesById: {
    main: { id: defaultSectionId, data: {} },
  },
  sectionOrder: [defaultSectionId],
  selectedEntryId: null,
  selectedSectionId: null,
}

function reducer(state: ResumeState, action: Action): ResumeState {
  switch (action.type) {
    case 'section/add': {
      const id = action.payload.id ?? makeId() // generate if not provided
      if (state.sectionsById[id]) return state // no-op if already exists
      return {
        ...state,
        sectionsById: {
          ...state.sectionsById,
          [id]: {
            id,
            component: action.payload.component,
            entryIds: [],
          },
        },
        sectionOrder: [...state.sectionOrder, id],
      }
    }
    case 'section/remove': {
      const { sectionId } = action.payload
      const section = state.sectionsById[sectionId]
      if (!section || sectionId === 'main') return state

      // remove entries belonging to this section
      const newEntries = { ...state.entriesById }
      for (const eid of section.entryIds) delete newEntries[eid]
      // [keyToRemove, ...rest] = obj;
      // Then you can use rest which will be the original object without the keyToRemove
      const { [sectionId]: _, ...restSections } = state.sectionsById

      return {
        ...state,
        sectionsById: restSections,
        entriesById: newEntries,
        sectionOrder: state.sectionOrder.filter((id) => id !== sectionId),
        selectedEntryId:
          state.selectedEntryId && section.entryIds.includes(state.selectedEntryId)
            ? null
            : state.selectedEntryId,
      }
    }
    case 'entry/add': {
      const id = action.payload.entryId ?? makeId() // generate if not provided
      const { sectionId } = action.payload
      const section = state.sectionsById[sectionId]
      if (state.entriesById[id]) return state // no-op if already exists
      return {
        ...state,
        sectionsById: {
          ...state.sectionsById,
          [sectionId]: {
            ...section,
            entryIds: [...section.entryIds, id],
          },
        },
        entriesById: {
          ...state.entriesById,
          [id]: {
            id,
            data: action.payload.data,
          },
        },
      }
    }
    case 'entry/select': {
      const { entryId, sectionId } = action.payload

      return {
        ...state,
        selectedEntryId: entryId,
        selectedSectionId: sectionId,
      }
    }
    case 'entry/remove': {
      const { sectionId, entryId } = action.payload
      const section = state.sectionsById[sectionId]
      if (!section) return state

      // remove entries belonging to this section
      const { [entryId]: _, ...restEntries } = state.entriesById

      return {
        ...state,
        sectionsById: {
          ...state.sectionsById,
          [sectionId]: {
            ...section,
            entryIds: section.entryIds.filter((id) => id !== action.payload.entryId),
          },
        },
        entriesById: restEntries,
        selectedEntryId: null,
        selectedSectionId: null,
      }
    }
    default:
      return state
  }
}

const ResumeCtx = createContext<{ state: ResumeState; dispatch: React.Dispatch<Action> } | null>(
  null
)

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

export function useResume() {
  const ctx = useContext(ResumeCtx)
  if (!ctx) throw new Error('useResume must be used within <ResumeProvider>')
  return ctx
}
