import type { UUID, ISODateString } from '../formats'
import type { UserRole } from '../enums'

export type User = {
  id: UUID
  fullName: string
  cpf: string
  email: string
  phoneNumber?: string
  role: UserRole
  studentIds?: UUID[]
  createdAt: ISODateString
  updatedAt: ISODateString
}

export type CreateUser = Omit<User, 'id' | 'createdAt' | 'updatedAt'>

export type UpdateUser = Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>
