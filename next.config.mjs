/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    // Cloudflare Workers has no /_next/image optimizer. Cloudinary images are
    // resized/format-converted by Cloudinary itself; see src/utils/imageLoader.ts
    loader: 'custom',
    loaderFile: './src/utils/imageLoader.ts',
    deviceSizes: [480, 640, 750, 828, 1080, 1280, 1600],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/**' },
      { protocol: 'http', hostname: 'res.cloudinary.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.icons8.com', pathname: '/**' },
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts', '@nextui-org/react', 'framer-motion'],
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
    ];
  },
  async redirects() {
    return [
      // www -> apex (previously vercel.json). The explicit "/" rule is needed
      // because OpenNext leaves an empty :path* unsubstituted in the Location.
      {
        source: '/',
        has: [{ type: 'host', value: 'www.awol.naijup.ng' }],
        destination: 'https://awol.naijup.ng/',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.awol.naijup.ng' }],
        destination: 'https://awol.naijup.ng/:path*',
        permanent: true,
      },
      // Old misspelled route
      { source: '/defualters', destination: '/defaulters', permanent: true },
    ];
  },
};

export default nextConfig;

// Exposes Cloudflare bindings to `next dev`.
if (process.env.NODE_ENV === 'development') {
  const { initOpenNextCloudflareForDev } = await import('@opennextjs/cloudflare');
  initOpenNextCloudflareForDev();
}
