import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '190.254.2.225',
        port: '80',
        pathname: '/wp-content/**',
      },
      {
        protocol: 'https',
        hostname: 'thesun.my',
        pathname: '/wp-content/**',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // ISR configuration for WordPress content
  // Note: revalidate is handled per page in Next.js 13+

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Environment variables
  env: {
    WORDPRESS_API_URL: process.env.WORDPRESS_API_URL || 'http://190.254.2.225/wp-json/wp/v2',
    WORDPRESS_GRAPHQL_URL: process.env.WORDPRESS_GRAPHQL_URL || 'http://190.254.2.225/graphql',
  },

  // Compression
  compress: true,

  // Output optimization
  poweredByHeader: false,
};

export default nextConfig;
