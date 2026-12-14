import type { FirebaseOptions, FirebaseApp } from 'firebase/app'
import { initializeApp } from 'firebase/app'
import type { AppCheck } from 'firebase/app-check'
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider
} from 'firebase/app-check'

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.FIREBASE_DATABASE_URL,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID
}

const app: FirebaseApp = initializeApp(firebaseConfig)

export const initializeFirebaseAppCheck = (): AppCheck => {
  if (process.env.FIREBASE_APPCHECK_DEBUG_TOKEN) {
    self.FIREBASE_APPCHECK_DEBUG_TOKEN =
      process.env.FIREBASE_APPCHECK_DEBUG_TOKEN
  }

  const appCheck: AppCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(process.env.RECAPTCHA_SITE_KEY),
    isTokenAutoRefreshEnabled: true
  })

  return appCheck
}
