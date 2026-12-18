import type { UUID } from '../formats'

export type SchoolClass = {
  id: UUID
  name: string // Ex.: "8º Ano B"
  gradeLevel: string // Ex.: "8º Ano"
  academicYear: number // Ex.: 2026
  shift: 'morning' | 'afternoon' | 'full_time'
  teacherIds: UUID[]
}

export type CreateSchoolClass = Omit<SchoolClass, 'id' | 'teacherIds'>
