/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // GitHub Pages serves from subdirectory, this handles asset paths
  assetPrefix: process.env.NODE_ENV === 'production' ? '/NicolePortfolio' : '',
  basePath: process.env.NODE_ENV === 'production' ? '/NicolePortfolio' : '',
}

module.exports = nextConfig