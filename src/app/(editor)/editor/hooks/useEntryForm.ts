import { useDebounced } from '@/app/editor/hooks/useDebounced'
import { useResume } from '@/app/editor/resume-store'
import { type Entry, type EntryOf, type EntryType } from '@/app/editor/types'
import { useEffect, useState } from 'react'

export function useEntryForm<T extends EntryType>(entry: EntryOf<T>, onSubmit: (e: Entry) => void) {
  const { data } = entry
  const { state, dispatch } = useResume()

  const [form, setForm] = useState<EntryOf<T>['data']>(data)
  const debouncedForm = useDebounced(form)

  useEffect(() => {
    const changes = { ...entry, data: debouncedForm }
    dispatch({
      type: 'entry/update',
      payload: { entryId: state.resumes[state.selectedResumeId].selectedEntryId!, changes },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedForm, state.resumes[state.selectedResumeId].selectedEntryId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const latest = { ...form, [e.target.id]: e.target.value }
    setForm(latest)
  }

  const updateField = <K extends keyof EntryOf<T>['data']>(
    field: K,
    value: EntryOf<T>['data'][K]
  ) => {
    setForm({ ...form, [field]: value })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit({ ...entry, data: form })
  }

  return { form, setForm, handleChange, updateField, handleSubmit }
}
