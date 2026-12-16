import type { User } from '@/@types/entities/user'
import { adminDatabase } from '@/utils/firebase-admin'

export const createUser = async (user: User): Promise<void> => {
  const userRef = adminDatabase.ref(`users/${user.id}`)
  await userRef.set(user)
}

export const getUserById = async (id: string): Promise<User | null> => {
  const userRef = adminDatabase.ref(`users/${id}`)
  const snapshot = await userRef.get()

  if (!snapshot.exists()) return null

  return snapshot.val() as User
}

export const getUsers = async (): Promise<User[]> => {
  const usersRef = adminDatabase.ref('users')
  const snapshot = await usersRef.get()

  if (!snapshot.exists()) return []

  return Object.values(snapshot.val()) as User[]
}

export const updateUser = async (
  id: string,
  data: Partial<User>
): Promise<void> => {
  const userRef = adminDatabase.ref(`users/${id}`)
  await userRef.update(data)
}

export const deleteUser = async (id: string): Promise<void> => {
  const userRef = adminDatabase.ref(`users/${id}`)
  await userRef.remove()
}
