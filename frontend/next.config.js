/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['apkaai-assets.s3.ap-south-1.amazonaws.com', 'cdn.apkaai.com'],
    unoptimized: false,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  },
  typescript: {
    // Allow production builds even if there are type errors
    ignoreBuildErrors: true,
  },
  eslint: {
    // Allow production builds even if there are lint errors
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
