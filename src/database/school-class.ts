import type { SchoolClass } from '@/@types/entities/school-class'
import { adminDatabase } from '@/utils/firebase-admin'

export const createSchoolClass = async (
  schoolClass: SchoolClass
): Promise<void> => {
  const schoolClassRef = adminDatabase.ref(`schoolClasses/${schoolClass.id}`)
  await schoolClassRef.set(schoolClass)
}
