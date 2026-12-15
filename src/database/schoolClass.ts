import type { SchoolClass } from '@/@types/entities/schoolClass'
import { adminDatabase } from '@/utils/firebaseAdmin'

export const createSchoolClass = async (
  schoolClass: SchoolClass
): Promise<void> => {
  const schoolClassRef = adminDatabase.ref(`schoolClasses/${schoolClass.id}`)
  await schoolClassRef.set(schoolClass)
}
