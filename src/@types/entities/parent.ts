import type { User } from './user'

export type Parent = User & {
  role: 'parent'
  relationship: 'mother' | 'father' | 'guardian' | 'other'
}
