import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Use default server/serverless output so API routes and dynamic pages work on Vercel.
  images: {
    unoptimized: true,
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
  eslint: {
    // Optional: disable ESLint during build if you don't want to install/configure it yet.
    // Remove this if you add ESLint to the project.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;

