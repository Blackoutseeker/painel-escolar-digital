import type { UUID, ISODateString } from '../formats'

export type Student = {
  id: UUID
  registrationNumber: string // Matrícula escolar
  fullName: string
  birthDate: ISODateString
  classId: UUID
  parentIds: UUID[]
  isActive: boolean
  createdAt: ISODateString
}
