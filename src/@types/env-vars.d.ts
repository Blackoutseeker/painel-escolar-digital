export declare global {
  namespace NodeJS {
    interface ProcessEnv {
      FIREBASE_DATABASE_URL: string
      FIREBASE_PROJECT_ID: string
      FIREBASE_CLIENT_EMAIL: string
      FIREBASE_PRIVATE_KEY: string
    }
  }

  interface Window {
    FIREBASE_APP_CHECK_DEBUG_TOKEN: string | undefined
  }
}
