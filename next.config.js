/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: {
    buildActivity: false,
  },
  output: "export",
  trailingSlash: true,
};

module.exports = nextConfig;