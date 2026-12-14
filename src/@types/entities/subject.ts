import type { UUID } from '../formats'

export type Subject = {
  id: UUID
  name: string // Ex.: "Matemática"
  code?: string // Ex.: "MAT-08"
  teacherId: UUID
  classId: UUID
}
