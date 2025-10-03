export type SectionID = string
export type EntryID = string

export interface Entry {
  id: EntryID
  // shape of the editable fields per entry; adjust per section type
  data: Record<string, unknown>
}

export interface Section {
  id: SectionID
  component: string // e.g. "ProfessionalExperience", "Projects"
  entryIds: EntryID[] // order of entries in this section
}

export interface ResumeState {
  sectionsById: Record<SectionID, Section>
  entriesById: Record<EntryID, Entry> // stores all entries
  sectionOrder: SectionID[] // overall order of sections
  selectedEntryId?: EntryID | null // which entry is “open” in the editor
  selectedSectionId?: SectionID | null // which section is “open” in the editor
}
