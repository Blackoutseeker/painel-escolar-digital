import { NextRequest, NextResponse } from 'next/server'
import { verifyAppCheck } from '@/utils/firebase-app-check'
import { hasRequiredFields } from '@/utils/body-validation'
import type { User, CreateUser } from '@/@types/entities/user'
import { randomUUID } from 'crypto'
import { createUser, getUsers } from '@/database/user'

export async function GET(request: NextRequest) {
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

  const users = await getUsers()

  return NextResponse.json(users, { status: 200 })
}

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
  const requiredFields: (keyof CreateUser)[] = [
    'fullName',
    'cpf',
    'email',
    'role'
  ]

  if (!hasRequiredFields<CreateUser>(body, requiredFields)) {
    return NextResponse.json(
      { message: 'Missing required fields' },
      { status: 400 }
    )
  }

  const now = new Date().toISOString()

  const user: User = body as User
  user.id = randomUUID()
  user.createdAt = now
  user.updatedAt = now

  await createUser(user)

  return NextResponse.json(
    { message: 'User created successfully' },
    { status: 201 }
  )
}
