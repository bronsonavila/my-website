// Static export: `next build` writes plain files to out/, and Vercel serves them with no server.
// Response headers live in vercel.json, because an exported site has no Next.js server to send them.
/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: { unoptimized: true },
  output: 'export'
}

export default nextConfig
