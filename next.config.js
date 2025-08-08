/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Disable ESLint during builds on production
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Disable TypeScript checking during builds on production
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['images.unsplash.com'],
  },
  env: {
    HOSTAWAY_API_KEY: process.env.HOSTAWAY_API_KEY,
    GOOGLE_PLACES_API_KEY: process.env.GOOGLE_PLACES_API_KEY,
  },
}

module.exports = nextConfig
