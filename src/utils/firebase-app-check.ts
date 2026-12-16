import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { adminAppCheck } from './firebase-admin'

export const verifyAppCheck = async (request: NextRequest) => {
  try {
    const appCheckToken = request.headers.get('X-Firebase-AppCheck')

    if (!appCheckToken) {
      return NextResponse.json(
        { error: 'App Check token missing' },
        { status: 401 }
      )
    }

    await adminAppCheck.verifyToken(appCheckToken)
    return null
  } catch (error) {
    return NextResponse.json(
      { error: `Invalid App Check token: ${error}` },
      { status: 403 }
    )
  }
}
