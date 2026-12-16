import { NextRequest, NextResponse } from 'next/server'
import { verifyAppCheck } from '@/utils/firebase-app-check'
import type { User } from '@/@types/entities/user'
import { getUserById } from '@/database/user'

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

  const userId = request.nextUrl.searchParams.get('id')
  if (!userId) {
    return NextResponse.json({ message: 'Missing user ID' }, { status: 400 })
  }

  const user: User | null = await getUserById(userId)
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 })
  }

  return NextResponse.json(user, { status: 200 })
}
