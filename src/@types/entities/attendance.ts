import type { UUID, ISODateString } from '../formats'
import type { AttendanceStatus } from '../enums'

export type Attendance = {
  id: UUID
  studentId: UUID
  subjectId: UUID
  date: ISODateString // Data da aula
  status: AttendanceStatus
  justification?: string // Motivo em caso de 'atestado' ou 'atrasado'
  recordedBy: UUID // ID do professor
}
