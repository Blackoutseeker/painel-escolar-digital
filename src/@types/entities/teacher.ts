import type { User } from './user'
import type { UUID } from '../formats'

export type Teacher = User & {
  role: 'teacher'
  subjectIds: UUID[] // Disciplinas lecionadas
  classIds: UUID[] // Turmas atribuídas
  registrationCode?: string // Matrícula funcional do docente
  department?: string // Ex.: "Matemática", "Língua Portuguesa".
}
