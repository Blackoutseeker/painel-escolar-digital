import { NextRequest, NextResponse } from 'next/server'
import { verifyAppCheck } from '@/utils/firebase-app-check'
import type { SchoolClass } from '@/@types/entities/school-class'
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

  const schoolClass: SchoolClass = await request.json()
  schoolClass.id = randomUUID()
  await createSchoolClass(schoolClass)

  return NextResponse.json(
    { message: 'School class created successfully' },
    { status: 201 }
  )
}
