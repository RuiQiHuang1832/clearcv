'use client'
import { AddInputFieldSelect } from '@/app/editor/components/AddInputFieldSelect'
import { requiredFields } from '@/app/editor/data/fields'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Stack } from '@/components/ui/stack'
import { useState } from 'react'
import { type ContentProps, type Field } from './types'

export default function Main({ children }: ContentProps) {
  const [fields, setFields] = useState(requiredFields)

  const handleAddField = (field: Field) => {
    if (fields.find((f) => f.id === field.id)) return // Prevent adding duplicates
    setFields((prev) => [...prev, field])
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Edit Entry</h3>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Stack gap={5} direction="col" align="start">
          {fields.map((field) => (
            <Stack className="w-full" gap={3} key={field.id}>
              <Label htmlFor={field.id}>{field.label}</Label>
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
