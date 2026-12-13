export declare global {
  namespace NodeJS {
    interface ProcessEnv {
      FIREBASE_DATABASE_URL: string
    }
  }

  interface Window {
    FIREBASE_APP_CHECK_DEBUG_TOKEN: string | undefined
  }
}
