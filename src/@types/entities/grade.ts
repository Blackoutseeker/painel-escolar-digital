import type { UUID, ISODateString } from '../formats'
import type { TermPeriod } from '../enums'

export type Grade = {
  id: UUID
  studentId: UUID
  subjectId: UUID
  term: TermPeriod
  score: number // Ex.: 8.5
  maxScore: number // Ex.: 10.0
  weight?: number // Peso da avaliação (opcional)
  assessmentName: string // Ex.: "AV1", "AVF"
  teacherNotes?: string
  recordedAt: ISODateString
}
