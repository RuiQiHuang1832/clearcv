'use client'
import { AddInputFieldSelect } from '@/app/editor/components/AddInputFieldSelect'
import { requiredFields } from '@/app/editor/data/fields'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { type ContentProps, type Field } from './types'

export default function Main({ children }: ContentProps) {
  const [fields, setFields] = useState<Field[]>(requiredFields)

  const handleAddField = (field: Field) => {
    if (fields.find((f) => f.id === field.id)) return // Prevent adding duplicates
    setFields((prev) => [...prev, field])
  }
  const handleRemoveField = (fieldID: string) => {
    setFields((prev) => prev.filter((field) => field.id !== fieldID))
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Personal Details</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Stack gap={5} direction="col" align="start">
          {fields.map((field) => (
            <Stack className="w-full group" gap={3} key={field.id}>
              <Stack justify="between" className="flex-1 ">
                <Label htmlFor={field.id}>{field.label}</Label>
                {!field.required && (
                  <Stack
                    onClick={() => handleRemoveField(field.id)}
                    className="text-sm cursor-pointer opacity-0 group-hover:opacity-100 text-muted-foreground"
                    gap={2}
                  >
                    <FaTrash></FaTrash>Remove Field
                  </Stack>
                )}
              </Stack>
              <Input placeholder={field.placeholder} id={field.id} />
            </Stack>
          ))}
          <Stack direction="col" align="start" gap={3}>
            <Label>+ Additional Field</Label>
            <AddInputFieldSelect onSelectField={handleAddField} />
          </Stack>
        </Stack>
      </CardContent>
      <CardFooter>{children}</CardFooter>
    </Card>
  )
}
