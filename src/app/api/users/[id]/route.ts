import { NextRequest, NextResponse } from 'next/server'
import { verifyAppCheck } from '@/utils/firebase-app-check'
import type { User, UpdateUser } from '@/@types/entities/user'
import { getUserById, updateUser, deleteUser } from '@/database/user'
import { hasRequiredFields } from '@/utils/body-validation'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

  const { id: userId } = await params

  const user: User | null = await getUserById(userId)
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 })
  }

  return NextResponse.json(user, { status: 200 })
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

  const { id: userId } = await params
  if (!userId) {
    return NextResponse.json({ message: 'Missing user ID' }, { status: 400 })
  }

  const user: User | null = await getUserById(userId)
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 })
  }

  const body = await request.json()
  const requiredFields: (keyof UpdateUser)[] = [
    'fullName',
    'cpf',
    'email',
    'role'
  ]

  if (!hasRequiredFields<UpdateUser>(body, requiredFields)) {
    return NextResponse.json(
      { message: 'Missing required fields' },
      { status: 400 }
    )
  }

  const updatedUser: User = body as User
  updatedUser.updatedAt = new Date().toISOString()
  await updateUser(userId, updatedUser)

  return new NextResponse(null, { status: 204 })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

  const { id: userId } = await params
  if (!userId) {
    return NextResponse.json({ message: 'Missing user ID' }, { status: 400 })
  }

  const user: User | null = await getUserById(userId)
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 })
  }

  await deleteUser(userId)

  return new NextResponse(null, { status: 204 })
}
