/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // No next/image usage anywhere — disable the optimizer so /_next/image
  // can't be abused as an open remote-image proxy on Vercel.
  images: {
    unoptimized: true,
  },

  // Suppress Three.js SSR warnings
  transpilePackages: ["three"],
};

export default nextConfig;
