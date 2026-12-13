import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: 'images.unsplash.com',
        protocol: 'https',
        pathname: '/**'
      }
    ]
  },
  env: {
    FIREBASE_DATABASE_URL: process.env.FIREBASE_DATABASE_URL
  }
}

export default nextConfig
