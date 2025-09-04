/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['www.geekbloggers.com'], // Add the allowed domain(s)
  },
}

module.exports = nextConfig;
