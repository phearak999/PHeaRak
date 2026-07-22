/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow the local dev server to be reached via localhost or 127.0.0.1
  // (dev-only setting; ignored in production).
  allowedDevOrigins: ['localhost', '127.0.0.1'],
};

export default nextConfig;
