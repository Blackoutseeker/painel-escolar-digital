import { NextRequest, NextResponse } from 'next/server'
import { verifyAppCheck } from '@/utils/firebase-app-check'
import type { User } from '@/@types/entities/user'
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

  const user: User = await request.json()
  user.id = randomUUID()

  const now = new Date().toISOString()
  user.createdAt = now
  user.updatedAt = now

  await createUser(user)

  return NextResponse.json(
    { message: 'User created successfully' },
    { status: 201 }
  )
}
