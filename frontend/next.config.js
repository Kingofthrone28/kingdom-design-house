/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: true,
  images: {
    formats: ['image/avif', 'image/webp']
  },
  async headers() {
    return [{ source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }];
  },
  async redirects() {
    return [
      {
        source: '/case-studies/northwell-concept/',
        destination: '/case-studies/northwell/',
        permanent: true
      }
    ];
  }
}

module.exports = nextConfig
