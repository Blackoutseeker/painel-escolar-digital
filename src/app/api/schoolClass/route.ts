import { NextRequest, NextResponse } from 'next/server'
import { verifyAppCheck } from '@/utils/firebase-app-check'
import type {
  CreateSchoolClass,
  SchoolClass
} from '@/@types/entities/school-class'
import { hasRequiredFields } from '@/utils/body-validation'
import { randomUUID } from 'crypto'
import { createSchoolClass } from '@/database/school-class'

export async function POST(request: NextRequest) {
  const appCheckError = await verifyAppCheck(request)
  if (appCheckError) return appCheckError

  const bearerToken: string = process.env.BEARER_TOKEN
  const authorization: string | null = request.headers.get('Authorization')

  if (!authorization) {
    return NextResponse.json(
      { message: 'Missing Authorization header' },
      { status: 401 }
    )
  }

  if (authorization !== `Bearer ${bearerToken}`) {
    return NextResponse.json({ message: 'Not allowed' }, { status: 403 })
  }

  const body = await request.json()
  const requiredFields: (keyof CreateSchoolClass)[] = [
    'name',
    'gradeLevel',
    'academicYear',
    'shift'
  ]

  if (!hasRequiredFields<CreateSchoolClass>(body, requiredFields)) {
    return NextResponse.json(
      { message: 'Missing required fields' },
      { status: 400 }
    )
  }

  const schoolClass: SchoolClass = body as SchoolClass
  schoolClass.id = randomUUID()
  await createSchoolClass(schoolClass)

  return NextResponse.json(
    { message: 'School class created successfully' },
    { status: 201 }
  )
}
