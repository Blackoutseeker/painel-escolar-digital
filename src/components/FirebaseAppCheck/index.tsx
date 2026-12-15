'use client'

import type { FC } from 'react'
import { useEffect } from 'react'
import { initializeFirebaseAppCheck } from '@/utils/firebase'

const FirebaseAppCheck: FC = () => {
  useEffect(() => {
    initializeFirebaseAppCheck()
  }, [])

  return null
}

export default FirebaseAppCheck
