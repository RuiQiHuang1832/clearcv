import { type Entry, type EntryOf, type EntryType } from '@/app/editor/types'
import { useState } from 'react'
export function useEntryForm<T extends EntryType>(entry: EntryOf<T>, onSubmit: (e: Entry) => void) {
  const { data } = entry

  const [form, setForm] = useState<EntryOf<T>['data']>(data)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value })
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
