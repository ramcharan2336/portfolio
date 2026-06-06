/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: {
    buildActivity: false,
  },
  output: "export",
  trailingSlash: true,
  basePath: "/portfolio",        // ← replace with your exact GitHub repo name
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;