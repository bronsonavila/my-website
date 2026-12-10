/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
        ]
      },
      // The /resume page shows the PDF in a frame; only this site may frame it.
      { source: '/resume.pdf', headers: [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
      ...['/galleries/:path*', '/projects/:path*'].map((source) => ({
        source,
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
      }))
    ]
  }
}

export default nextConfig
