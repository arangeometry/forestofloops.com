/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true }, // The CV pages are already sized, so the image server isn't needed.
  // The Vercel address serves the same pages, so send people and crawlers to the real domain.
  async redirects() {
    return [{ source: '/:path*', has: [{ type: 'host', value: 'forestofloops.vercel.app' }], destination: 'https://forestofloops.com/:path*', permanent: true }]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ]
  },
}
module.exports = nextConfig
