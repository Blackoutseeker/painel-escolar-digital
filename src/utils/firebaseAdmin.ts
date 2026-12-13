import { getApps, initializeApp, cert } from 'firebase-admin/app'
import serviceAccount from '@/../serviceAccountKey.json'
import type { ServiceAccount } from 'firebase-admin'
import { getDatabase } from 'firebase-admin/database'
import { getAuth } from 'firebase-admin/auth'
import { getAppCheck } from 'firebase-admin/app-check'

if (getApps().length === 0) {
  initializeApp({
    credential: cert(serviceAccount as ServiceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL
  })
}

export const adminDatabase = getDatabase()
export const adminAuth = getAuth()
export const adminAppCheck = getAppCheck()
